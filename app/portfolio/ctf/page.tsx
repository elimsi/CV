"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import CtfCard from "../../components/CtfCard";
import type { CtfItem } from "@/types";

export default function CtfPage() {
  const { t } = useApp();

  const cards: CtfItem[] = [
    {
      ...t.ctf.cyberApocalypse,
      tags: [...t.ctf.cyberApocalypse.tags],
      status: "completed",
      badgeBg: "#111111",
      badgeColor: "#9FEF00",
      image: "/images/HTB.png",
      imageContain: true,
      isEpic: true,
      performance: t.ctf.cyberApocalypse.performance,
      categories: t.ctf.cyberApocalypse.categories,
      extendedDesc: t.ctf.cyberApocalypse.extendedDesc,
    },
    {
      ...t.ctf.inpt,
      tags: [...t.ctf.inpt.tags],
      status: "completed",
      badgeBg: "#EF4444",
      badgeColor: "#ffffff",
      image: "/images/inpt_ctf.png",
      imageContain: false,
    },
    {
      ...t.ctf.adDefense,
      tags: [...t.ctf.adDefense.tags],
      status: "completed",
      badgeBg: "#3B82F6",
      badgeColor: "#ffffff",
      image: "/images/AD_lab.png",
      imageContain: false,
    },
  ];

  return (
    <SectionPage title={t.ctf.title} sub={t.ctf.sub}>
      <div className="flex flex-col gap-6">
        <div className="bg-card border-[3px] border-ink shadow-pixel px-4 py-3 flex items-center gap-3">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-progressgreen animate-pulse flex-none" />
          <span className="font-mono text-[12.5px] text-sub">
            {t.ctf.handleNotice}
          </span>
        </div>
        {cards.map((item) => (
          <CtfCard key={item.title} item={item} />
        ))}
      </div>
    </SectionPage>
  );
}
