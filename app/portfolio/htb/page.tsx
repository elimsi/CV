"use client";
import { useState } from "react";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import HtbLabCard from "../../components/HtbLabCard";
import PixelButton from "../../components/PixelButton";

type LabTab = "htb" | "cpts" | "other";

export default function LabsPage() {
  const { t } = useApp();
  const [tab, setTab] = useState<LabTab>("htb");
  const tabs: LabTab[] = ["htb", "cpts", "other"];
  const activeLabs = t.htb.items[tab] || [];

  return (
    <SectionPage title={t.htb.title} sub={t.htb.sub} wide>
      <div className="flex flex-col gap-8">
        <div className="flex gap-3 flex-wrap">
          {tabs.map((k) => (
            <PixelButton key={k} small active={tab === k} onClick={() => setTab(k)}>
              {t.htb.tabs[k] + " (" + (t.htb.items[k]?.length ?? 0) + ")"}
            </PixelButton>
          ))}
        </div>
        {activeLabs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {activeLabs.map((lab, index) => (
              <HtbLabCard key={lab.machine + index} lab={lab} />
            ))}
          </div>
        ) : (
          <div className="border-[3px] border-dashed border-[#b9b9b9] bg-bg opacity-70 min-h-[170px] flex items-center justify-center px-6">
            <span className="font-pixel text-[9px] text-sub text-center leading-[2]">{t.htb.otherDesc}</span>
          </div>
        )}
      </div>
    </SectionPage>
  );
}
