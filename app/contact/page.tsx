"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "../providers";
import { links } from "@/lib/translations";
import PageShell from "../components/PageShell";
import Character from "../components/Character";
import SpeechBubble from "../components/SpeechBubble";
import SocialIcon from "../components/SocialIcon";
import RecruiterQuestForm from "../components/RecruiterQuestForm";
import BackButton from "../components/BackButton";
import { trackExternalLink } from "@/lib/analytics";
import type { CharacterAnim } from "@/types";

export default function ContactPage() {
  const { t, sfx } = useApp();
  const [msg, setMsg] = useState<string | null>(null);
  const [happy, setHappy] = useState(false);
  const [anim, setAnim] = useState<CharacterAnim>("idle");
  const [idleIdx, setIdleIdx] = useState(0);
  const hovering = useRef(false);

  useEffect(() => {
    const id = setInterval(() => { if (!hovering.current) setIdleIdx((i) => i + 1); }, 5000);
    return () => clearInterval(id);
  }, []);

  // Hovering a social makes him hop happily, facing the visitor.
  const enter = (m: string) => { hovering.current = true; setHappy(true); setMsg(m); };
  const leave = () => { hovering.current = false; setHappy(false); setMsg(null); };
  const activate = () => {
    setAnim("slash"); setMsg(t.contact.bubbles.seeYou);
    setTimeout(() => setAnim("idle"), 520);
  };

  const b = t.contact.bubbles;
  const socials = [
    { label: "in", title: "LinkedIn", href: links.linkedin, bg: "#0A66C2", msg: b.linkedin },
    { label: "GH", title: "GitHub", href: links.github, bg: "#111111", msg: b.github, icon: "/images/git-icon.png", invertIcon: true },
    { label: "THM", title: "TryHackMe", href: links.tryhackme, bg: "#EF4444", msg: b.tryhackme, fontSize: 8 },
    { label: "HTB", title: "Hack The Box", href: links.hackthebox, bg: "#FFFFFF", msg: b.hackthebox, icon: "/images/HTB.png" },
    { label: "@", title: "Email", href: links.mail, bg: "#9333EA", msg: b.mail, fontSize: 13 },
    { label: "X", title: "X", href: links.x, bg: "#111111", msg: b.x },
    { label: "DC", title: "Discord", href: links.discord, bg: "#5865F2", msg: b.discord, icon: "/images/discord-icon.png" },
    { label: "CTF", title: "CTFtime", href: links.ctftime, bg: "#22C55E", msg: b.ctftime, fontSize: 8 },
    { label: "M", title: "Medium", href: links.medium, bg: "#111111", msg: b.medium, icon: "/images/medium_logo.png" },
    { label: "SP", title: "Spotify", href: links.spotify, bg: "#FFFFFF", msg: b.spotify, icon: "/images/spotify_logo.png" },
  ];

  return (
    <PageShell cat="play">
      <div className="min-h-screen flex flex-col items-center justify-start gap-8 px-4 sm:px-6 pt-28 sm:pt-24 pb-16 max-w-[1280px] mx-auto">
        <h1 className="font-pixel text-[clamp(16px,2.4vw,22px)] tracking-[4px] text-center m-0">
          {t.contact.title}
        </h1>

        <div className="w-full flex flex-col items-center justify-center gap-10 mt-2">
          {/* Top Section: Avatar, Character dialogue & Direct Socials */}
          <div className="flex flex-col items-center gap-5 w-full max-w-[500px]">
            {/* Identity pill */}
            <div className="flex items-center gap-4 bg-[#111111] border-[3px] border-ink rounded-full py-2 pl-2.5 pr-8 shadow-[4px_4px_0_rgba(0,0,0,0.3)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/profile-pic.jpg" alt="Ismail" className="w-12 h-12 rounded-full object-cover object-top border-2 border-black" />
              <span className="font-pixel text-[12px] text-[#F5F5F5]">{t.contact.handle}</span>
            </div>

            {/* Speech bubble above character */}
            <div className="flex flex-col items-center">
              <SpeechBubble text={msg ?? b.default[idleIdx % b.default.length]} className="z-[2]" wrap />
              <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-end justify-center" style={{ animation: happy ? "khop 0.5s ease-in-out infinite" : "none" }}>
                <Character anim={anim} dir={2} scale={1.45} />
              </div>
            </div>

            {/* Socials Grid */}
            <div className="flex flex-wrap justify-center gap-4 max-w-[420px]">
              {socials.map((s) => (
                <SocialIcon key={s.title} {...s} onEnter={() => enter(s.msg)} onLeave={leave} onActivate={activate} />
              ))}
            </div>

            {/* Direct Email */}
            <a
              href={links.mail}
              onMouseEnter={() => sfx("hover")}
              onClick={() => { sfx("click"); trackExternalLink(links.mail); }}
              className="font-pixel text-[9px] tracking-wide text-center leading-loose hover:text-[#d97706] transition-colors"
            >
              {t.contact.sendRaven + " — ISMAIL.ELKHOBZI@ESITH.NET"}
            </a>
          </div>

          {/* Recruiter Quest Board */}
          <div className="w-full max-w-2xl flex justify-center">
            <RecruiterQuestForm />
          </div>
        </div>

        <div className="mt-4">
          <BackButton />
        </div>
      </div>
    </PageShell>
  );
}
