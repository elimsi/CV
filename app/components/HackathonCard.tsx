"use client";
import { useApp } from "../providers";
import Tag from "./Tag";
import ImageCarousel from "./ImageCarousel";
import type { HackathonItem } from "@/types";

export default function HackathonCard({ item }: { item: HackathonItem }) {
  const { t } = useApp();
  const images = [item.image, ...(item.gallery ?? [])].filter(Boolean) as string[];
  const isPrep = item.status === "inPrep";
  return (
    <div className="bg-card border-[3px] border-ink shadow-pixelLg grid md:grid-cols-[40%_1fr]">
      <div className="relative min-h-[260px] md:min-h-[300px] bg-bg md:border-r-[3px] border-b-[3px] md:border-b-0 border-ink overflow-hidden">
        <div className="absolute inset-0">
          {images.length ? (
            <ImageCarousel images={images} alt={item.title} />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-pixel text-[9px] text-sub">{t.common.noImage}</div>
          )}
        </div>
      </div>
      <div className="p-6 flex flex-col gap-3.5">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-pixel text-[8px] bg-folderred text-white border-2 border-ink px-2.5 py-1.5">{item.badge}</span>
          <span className="font-mono text-[12px] font-semibold text-sub">{item.date}</span>
          <span className={"font-pixel text-[8px] " + (isPrep ? "text-folderyellow" : "text-purple")}>
            {isPrep ? "⚡ " + t.common.inPrep : "✓ " + t.common.participated}
          </span>
        </div>
        <h2 className="font-pixel text-[11px] sm:text-[12px] text-ink leading-relaxed m-0">{item.title}</h2>
        <p className="font-body text-[14px] leading-relaxed text-sub m-0">{item.desc}</p>
        {item.quote && <div className="font-mono text-[12px] leading-relaxed text-purple italic border-l-2 border-purple pl-3">{"“" + item.quote + "”"}</div>}
        {item.team && <div className="font-mono text-[12.5px] font-medium text-ink">{item.team}</div>}
        {item.organizer && <div className="font-mono text-[12px] text-sub">{item.organizer}</div>}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">{item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
      </div>
    </div>
  );
}
