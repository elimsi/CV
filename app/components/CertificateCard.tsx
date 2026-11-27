"use client";
import { useState } from "react";
import { useApp } from "../providers";
import Tag from "./Tag";
import PixelButton from "./PixelButton";
import Lightbox, { ZoomHint } from "./Lightbox";
import { trackCertificateOpen } from "@/lib/analytics";
import type { CertItem } from "@/types";

// CSS-drawn padlock (no emoji): rounded shackle over a solid body.
function Lock() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-4 h-3 border-[3px] border-b-0 border-sub rounded-t-full" />
      <div className="w-7 h-5 bg-sub" />
    </div>
  );
}

export default function CertificateCard({ item }: { item: CertItem }) {
  const { t } = useApp();
  const [zoomed, setZoomed] = useState(false);

  if (item.status === "locked") {
    return (
      <div className="border-[3px] border-dashed border-[#b9b9b9] bg-bg opacity-60 min-h-[260px] flex flex-col items-center justify-center gap-3">
        <Lock />
        <div className="font-pixel text-[10px] text-sub">{t.certificates.locked}</div>
        <div className="font-pixel text-[8px] text-sub">{t.certificates.comingSoon}</div>
      </div>
    );
  }
  return (
    <div
      className="relative bg-card border-[3px] border-ink shadow-pixelLg p-4 flex flex-col gap-2.5 group"
      onClick={() => trackCertificateOpen(item.title)}
    >
      {zoomed && item.image && (
        <Lightbox src={item.image} alt={item.title} onClose={() => setZoomed(false)} />
      )}
      <div className="relative w-full h-[180px] border-2 border-ink bg-[#f8f8f8] flex items-center justify-center overflow-hidden p-2">
        {item.image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed(true);
              }}
              className="w-full h-full object-contain cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <ZoomHint />
          </>
        ) : (
          <Lock />
        )}
      </div>
      <div className="font-pixel text-[10px] leading-relaxed text-ink min-h-[30px]">{item.title}</div>
      <div className="font-body text-[13px] text-sub">{item.issuer}</div>
      <div className="flex items-center justify-between gap-2">
        <span className={"font-pixel text-[8px] " + (item.status === "completed" ? "text-green-600" : "text-folderyellow")}>
          {item.status === "completed" ? "✓ " + t.common.completed : "⚡ " + t.common.inPrep}
        </span>
        {item.date && <span className="font-pixel text-[8px] text-sub">{item.date}</span>}
      </div>
      <div className="flex flex-wrap gap-1.5">{item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
      {(item.verifyUrl || item.pdf) && (
        <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
          {item.verifyUrl && (
            <PixelButton small href={item.verifyUrl} external>
              {t.common.verifyBadge + " >"}
            </PixelButton>
          )}
          {item.pdf && (
            <PixelButton small href={item.pdf} external>
              {t.common.viewPdf + " >"}
            </PixelButton>
          )}
        </div>
      )}
    </div>
  );
}
