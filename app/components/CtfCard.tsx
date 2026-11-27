"use client";
import { useState } from "react";
import { useApp } from "../providers";
import Tag from "./Tag";
import Lightbox, { ZoomHint } from "./Lightbox";
import type { CtfItem } from "@/types";

export default function CtfCard({ item }: { item: CtfItem }) {
  const { t } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const done = item.status === "completed";

  if (item.isEpic) {
    return (
      <>
        {isModalOpen && item.image && (
          <Lightbox src={item.image} alt={item.title} onClose={() => setIsModalOpen(false)} />
        )}
        <div className="bg-card border-[3px] border-ink shadow-pixelLg flex flex-col group">
          {item.image && (
            <div
              className={"border-b-[3px] border-ink overflow-hidden cursor-zoom-in relative flex items-center justify-center " + (item.imageContain ? "bg-[#111111] h-[180px] p-6" : "h-[220px] bg-bg")}
              onClick={() => setIsModalOpen(true)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                className={"transition-transform duration-300 ease-out-quart group-hover:scale-[1.03] " + (item.imageContain ? "max-h-full max-w-full object-contain" : "w-full h-full object-cover")}
              />
              <ZoomHint />
            </div>
          )}
          <div className="p-6 sm:p-7 flex flex-col gap-6">
            {/* Header section */}
            <div className="flex flex-col gap-3 border-b-2 border-dot pb-5">
              <div className="flex items-center gap-3.5 flex-wrap">
                <span className="font-pixel text-[10px] border-2 border-ink px-3 py-2" style={{ background: item.badgeBg, color: item.badgeColor }}>{item.title}</span>
                <span className="font-mono text-[12px] font-semibold text-progressgreen">{item.xp}</span>
                <span className={"font-pixel text-[8px] " + (done ? "text-green-600" : "text-folderyellow")}>
                  {done ? "✓ " + t.common.completed : "⚡ " + t.common.inProgress}
                </span>
              </div>
              <p className="font-body text-[14.5px] leading-relaxed text-sub m-0">{item.desc}</p>
            </div>

            {/* Arena Telemetry Section */}
            {item.performance && (
              <div className="flex flex-col gap-3">
                <div className="font-pixel text-[10px] text-ink">{t.ctf.performanceTitle}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="flex flex-col gap-1 border-2 border-ink bg-bg p-3 shadow-pixelSm">
                    <span className="font-pixel text-[7px] text-sub">{item.performance.rank.split(":")[0]}</span>
                    <span className="font-mono text-[12px] font-bold text-ink">{item.performance.rank.split(":")[1]}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-2 border-ink bg-bg p-3 shadow-pixelSm">
                    <span className="font-pixel text-[7px] text-sub">{item.performance.solved.split(":")[0]}</span>
                    <span className="font-mono text-[12px] font-bold text-ink">{item.performance.solved.split(":")[1]}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-2 border-ink bg-bg p-3 shadow-pixelSm">
                    <span className="font-pixel text-[7px] text-sub">{item.performance.score.split(":")[0]}</span>
                    <span className="font-mono text-[12px] font-bold text-green-600">{item.performance.score.split(":")[1]}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-2 border-ink bg-bg p-3 shadow-pixelSm">
                    <span className="font-pixel text-[7px] text-sub">{item.performance.team.split(":")[0]}</span>
                    <span className="font-mono text-[12px] font-bold text-purple">{item.performance.team.split(":")[1]}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Challenge Categories Section */}
            {item.categories && (
              <div className="flex flex-col gap-3">
                <div className="font-pixel text-[10px] text-ink">{t.ctf.categoriesTitle}</div>
                <div className="flex flex-wrap gap-1.5">
                  {item.categories.map((cat) => (
                    <Tag key={cat}>{cat}</Tag>
                  ))}
                </div>
                {item.extendedDesc && (
                  <p className="font-body text-[14px] leading-relaxed text-sub mt-2 border-l-4 border-ink pl-4 py-1 italic">
                    {item.extendedDesc}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {isModalOpen && item.image && (
        <Lightbox src={item.image} alt={item.title} onClose={() => setIsModalOpen(false)} />
      )}
      <div className="bg-card border-[3px] border-ink shadow-pixelLg flex flex-col group">
        {item.image && (
          <div
            className={"border-b-[3px] border-ink overflow-hidden relative cursor-zoom-in " + (item.imageContain ? "bg-bg p-4" : "h-[210px]")}
            onClick={() => setIsModalOpen(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              className={"transition-transform duration-300 ease-out-quart group-hover:scale-[1.03] " + (item.imageContain ? "w-full h-auto block" : "w-full h-full object-cover")}
            />
            <ZoomHint />
          </div>
        )}
        <div className="p-6 flex flex-col gap-3.5">
          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="font-pixel text-[10px] border-2 border-ink px-3 py-2" style={{ background: item.badgeBg, color: item.badgeColor }}>{item.title}</span>
            <span className="font-mono text-[12px] font-semibold text-green-600">{item.xp}</span>
            <span className={"font-pixel text-[8px] " + (done ? "text-green-600" : "text-folderyellow")}>
              {done ? "✓ " + t.common.completed : "⚡ " + t.common.inProgress}
            </span>
          </div>
          <p className="font-body text-[14.5px] leading-relaxed text-sub m-0">{item.desc}</p>
          <div className="flex flex-wrap gap-1.5">{item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
        </div>
      </div>
    </>
  );
}
