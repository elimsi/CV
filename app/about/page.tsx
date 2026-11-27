"use client";
import { useState } from "react";
import { useApp } from "../providers";
import { useTypewriter } from "@/lib/utils";
import PageShell from "../components/PageShell";
import Character from "../components/Character";
import SpeechBubble from "../components/SpeechBubble";
import PixelButton from "../components/PixelButton";
import Tag from "../components/Tag";
import { trackCvDownload } from "@/lib/analytics";

function SkillsAccordion() {
  const { t, sfx } = useApp();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-3.5">
      {t.about.skills.map((cat, i) => {
        const isOpen = open === i;
        return (
          <div key={cat.title} className="bg-card border-[3px] border-ink shadow-pixel">
            <button
              type="button"
              onClick={() => { sfx("click"); setOpen(isOpen ? null : i); }}
              onMouseEnter={() => sfx("hover")}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-3.5 px-5 py-4 font-pixel text-[9px] sm:text-[10px] text-ink text-left cursor-pointer transition-colors duration-150 hover:bg-[#f3e8ff] dark:hover:bg-[#231d36]"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="inline-block w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-purple transition-transform duration-200 ease-out-quart flex-none"
                  style={{ transform: isOpen ? "rotate(90deg)" : "none" }}
                />
                <span>{cat.title}</span>
              </div>
              <span className="font-mono text-[11px] text-sub font-semibold">
                {cat.items.length}
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-200 ease-out-quart"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="border-t-[3px] border-ink bg-bg px-5 py-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[12.5px] font-medium text-ink bg-card border-2 border-ink px-3 py-1.5 shadow-pixelSm"
                    >
                      {"▸ " + item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function EducationTimeline() {
  const { t } = useApp();
  return (
    <div className="flex flex-col gap-5">
      {t.about.education.map((edu, idx) => (
        <div
          key={edu.degree}
          className="relative bg-card border-[3px] border-ink shadow-pixelLg p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start"
        >
          {/* Left Accent Bar */}
          <span
            aria-hidden
            className="absolute left-0 top-0 bottom-0 w-1.5"
            style={{ background: idx === 0 ? "#C084FC" : idx === 1 ? "#3B82F6" : "#22C55E" }}
          />
          {edu.logo && (
            <div className="w-16 h-16 bg-white border-2 border-ink p-1.5 flex items-center justify-center flex-none shadow-pixelSm ml-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={edu.logo} alt={edu.school} className="max-w-full max-h-full object-contain" />
            </div>
          )}
          <div className="flex flex-col gap-2.5 flex-1 ml-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[12px] font-semibold text-purple bg-bg border-2 border-ink px-2.5 py-0.5 shadow-pixelSm">
                {edu.period}
              </span>
              <span className="font-pixel text-[8px] bg-[#111111] text-[#EAB308] border-2 border-ink px-2.5 py-1">
                {edu.badge}
              </span>
            </div>
            <h3 className="font-pixel text-[10px] sm:text-[11px] leading-relaxed text-ink m-0">
              {edu.degree}
            </h3>
            <div className="font-mono text-[12.5px] font-semibold text-sub">
              {edu.school}
            </div>
            <p className="font-body text-[14px] leading-relaxed text-sub m-0">
              {edu.desc}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {edu.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Badge({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span className={"font-pixel text-[8px] border-2 border-ink rounded-full px-3.5 py-2 shadow-pixelSm whitespace-nowrap " + (active ? "bg-purple text-black" : "bg-card text-ink")}>
      {children}
    </span>
  );
}

export default function AboutPage() {
  const { t } = useApp();
  const { typed } = useTypewriter(t.about.questText);
  return (
    <PageShell cat="sit">
      <div className="min-h-screen max-w-[1060px] mx-auto px-6 sm:px-8 pt-32 sm:pt-24 pb-20 flex flex-col gap-12">
        {/* Top Section: Badges & Hero Stats Card */}
        <div className="flex flex-col gap-7">
          <div className="flex gap-2.5 flex-wrap">
            <Badge active>{t.about.badgeProfile}</Badge>
            <Badge>{t.about.badgeLvl}</Badge>
            <Badge>{t.about.badgeClass}</Badge>
            <Badge>{t.about.badgeGuild}</Badge>
          </div>

          <div className="flex gap-10 items-stretch flex-wrap">
            <div className="flex-[2_1_240px] min-w-[220px] flex flex-col items-center justify-end pb-2 select-none">
              <SpeechBubble text={t.about.bubble} className="ml-12 -mb-4 z-[2]" />
              <div className="w-[220px] h-[220px] flex items-end justify-center">
                <Character anim="idle" scale={1.7} />
              </div>
            </div>

            <div className="flex-[3_1_440px] min-w-[300px] bg-card border-[3px] border-ink shadow-pixelLg p-6 sm:p-7 flex flex-col gap-5">
              <div>
                <h1 className="font-pixel text-[clamp(14px,1.9vw,19px)] leading-relaxed text-ink m-0">{t.about.name}</h1>
                <div className="h-1 bg-ink mt-3" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 font-pixel text-[9px] leading-[1.8] text-ink">
                <div>{t.about.titleLabel + ": "}<span className="text-purple">{t.about.titleVal}</span></div>
                <div>{t.about.statusLabel + ": "}<span className="text-progressgreen">{t.about.statusVal}</span></div>
                <div>{t.about.clazz + ": "}<span className="text-folderblue">{t.about.clazzVal}</span></div>
                <div>{t.about.guild + ": "}<span className="text-folderred">{t.about.guildVal}</span></div>
              </div>

              <div className="flex flex-col gap-2 bg-bg border-2 border-ink p-4">
                <div className="font-pixel text-[8.5px] text-sub">{t.about.currentQuest}</div>
                <div className="font-mono text-[13px] font-medium text-ink leading-relaxed min-h-[2.8em]">
                  {typed}<span className="inline-block w-[3px] h-[1.1em] bg-purple align-text-bottom animate-[kblink_0.8s_infinite] ml-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Guild Banner & Primary CTAs */}
          <div className="flex gap-5 flex-wrap items-stretch justify-between">
            <div className="flex-[1_1_420px] bg-card border-[3px] border-ink shadow-pixelLg px-5 py-4 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/esith.png" alt="ESITH logo" className="h-14 w-auto bg-white border-2 border-ink p-1 flex-none object-contain" />
              <div className="flex flex-col gap-1.5">
                <div className="font-pixel text-[8.5px] text-sub">{t.about.guildAffiliation}</div>
                <div className="font-mono text-[12px] font-semibold text-ink leading-snug">
                  {t.about.schoolName}
                </div>
                <div className="font-pixel text-[8px] text-purple leading-relaxed">
                  {t.about.schoolProg}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-center">
              <PixelButton href="/EL_KHOBZI_Ismail.pdf" download="EL_KHOBZI_Ismail.pdf" onClick={trackCvDownload}>
                {"📄 " + t.about.downloadCV}
              </PixelButton>
              <PixelButton href="/contact" active>
                {t.about.postQuestCta}
              </PixelButton>
            </div>
          </div>
        </div>

        {/* Section 2: Academic Foundation & Education Timeline */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-pixel text-[12px] sm:text-[13px] tracking-wider text-ink m-0">
              {t.about.educationTitle}
            </h2>
            <p className="font-pixel text-[8px] text-sub leading-relaxed m-0">
              {t.about.educationSub}
            </p>
            <div className="h-1 bg-ink w-48 mt-1" />
          </div>
          <EducationTimeline />
        </section>

        {/* Section 3: Technical Skills Arsenal */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-pixel text-[12px] sm:text-[13px] tracking-wider text-ink m-0">
              {t.about.skillsTitle}
            </h2>
            <p className="font-pixel text-[8px] text-sub leading-relaxed m-0">
              {t.about.skillsSub}
            </p>
            <div className="h-1 bg-ink w-48 mt-1" />
          </div>
          <SkillsAccordion />
        </section>
      </div>
    </PageShell>
  );
}
