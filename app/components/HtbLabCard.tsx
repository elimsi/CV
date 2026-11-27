"use client";
import { useState } from "react";
import { useApp } from "../providers";
import Tag from "./Tag";
import PixelButton from "./PixelButton";
import Lightbox, { ZoomHint } from "./Lightbox";
import { trackHtbLabOpen } from "@/lib/analytics";
import type { HtbLab } from "@/types";

export default function HtbLabCard({ lab }: { lab?: HtbLab }) {
  const { t } = useApp();
  const [zoomed, setZoomed] = useState(false);
  const locked = !lab;

  if (locked) {
    return (
      <div className="p-5 flex flex-col gap-3 min-h-[200px] border-[3px] border-dashed border-[#b9b9b9] bg-bg opacity-70">
        <div className="font-pixel text-[9px] text-ink">{t.htb.machine + ": " + t.htb.locked}</div>
        <div className="font-pixel text-[8px] text-sub">{t.htb.difficulty + ": " + t.htb.locked}</div>
      </div>
    );
  }

  const isPdfOrExternal = lab.writeup?.endsWith(".pdf") || lab.writeup?.startsWith("http");

  return (
    <div className="bg-card border-[3px] border-ink shadow-pixelLg flex flex-col group">
      {zoomed && lab.image && (
        <Lightbox src={encodeURI(lab.image)} alt={lab.machine} onClose={() => setZoomed(false)} />
      )}
      {lab.image && (
        <div
          onClick={() => setZoomed(true)}
          className="relative w-full h-[165px] border-b-[3px] border-ink overflow-hidden bg-[#111111] flex items-center justify-center cursor-zoom-in"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={encodeURI(lab.image)}
            alt={lab.machine}
            className="w-full h-full object-cover transition-transform duration-300 ease-out-quart group-hover:scale-[1.03]"
          />
          <ZoomHint />
        </div>
      )}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-pixel text-[7.5px] text-sub uppercase">{t.htb.machine}</span>
          <span
            className={
              "font-mono text-[11px] font-semibold px-2 py-0.5 border border-ink " +
              (lab.difficulty.toLowerCase() === "easy"
                ? "bg-green-500/15 text-green-600 dark:text-green-400"
                : lab.difficulty.toLowerCase() === "medium"
                ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                : "bg-purple/20 text-ink")
            }
          >
            {lab.difficulty}
          </span>
        </div>
        <h3 className="font-pixel text-[10px] leading-relaxed text-ink m-0">{lab.machine}</h3>
        {lab.description && (
          <p className="font-body text-[13.5px] leading-relaxed text-sub m-0">{lab.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5">{lab.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
        <div className="mt-auto pt-2 flex items-center">
          {lab.writeup ? (
            <PixelButton
              small
              href={encodeURI(lab.writeup)}
              external={isPdfOrExternal}
              onClick={() => trackHtbLabOpen(lab.machine)}
            >
              {lab.writeupLabel ?? t.htb.viewWriteup + " >"}
            </PixelButton>
          ) : (
            <span className="font-pixel text-[7.5px] text-sub border-2 border-dashed border-sub/50 bg-bg px-3 py-2">
              {t.common.writeupSoon}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
