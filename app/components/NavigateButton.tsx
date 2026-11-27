"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "../providers";
import PixelButton from "./PixelButton";

export default function NavigateButton() {
  const [open, setOpen] = useState(false);
  const { t } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);

  const items: Array<[string, string]> = [
    [t.nav.home, "/"],
    [t.nav.about, "/about"],
    [t.nav.portfolio, "/portfolio"],
    [t.nav.projects, "/portfolio/projects"],
    [t.nav.internships, "/portfolio/internships"],
    [t.nav.ctf, "/portfolio/ctf"],
    [t.nav.labs, "/portfolio/htb"],
    [t.nav.contact, "/contact"],
  ];

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      onClick={(e) => e.stopPropagation()}
      className="fixed top-14 left-3 sm:top-5 sm:left-5 z-30 flex flex-col items-start gap-2 select-none"
    >
      <PixelButton pill active onClick={() => setOpen((o) => !o)}>
        <span>{open ? "✕ " : "☰ "}</span>
        <span>{t.nav.navigate}</span>
      </PixelButton>
      {open && (
        <div
          className="flex flex-col items-start gap-1.5 pt-1 origin-top-left animate-in fade-in zoom-in-95 duration-150"
          style={{ transformOrigin: "top left" }}
        >
          {items.map(([label, href]) => {
            const isCurrent = pathname === href;
            return (
              <PixelButton
                key={href}
                pill
                small
                active={isCurrent}
                onClick={() => {
                  setOpen(false);
                  router.push(href);
                }}
              >
                {isCurrent ? "▸ " + label : label}
              </PixelButton>
            );
          })}
          <PixelButton
            pill
            small
            onClick={() => {
              try {
                localStorage.removeItem("ezio_intro");
              } catch {}
              setOpen(false);
              if (pathname === "/") window.location.reload();
              else router.push("/");
            }}
          >
            {t.nav.replay}
          </PixelButton>
        </div>
      )}
    </div>
  );
}
