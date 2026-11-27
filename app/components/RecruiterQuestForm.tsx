"use client";
import { useState } from "react";
import { useApp } from "../providers";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  company: string;
  email: string;
  roleType: string;
  domain: string;
  startDate: string;
  message: string;
  bot_check: string;
}

export default function RecruiterQuestForm() {
  const { t, sfx } = useApp();
  const f = t.contact.form;

  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    roleType: f.typeOptions[0] || "Stage PFE (Fin d'études 2027)",
    domain: f.domainOptions[0] || "Data Engineering & ETL (dbt, SQL, Pipelines)",
    startDate: "",
    message: "",
    bot_check: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecipient, setSubmittedRecipient] = useState<{ name: string; company: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sfx("click");
    setStatus("submitting");
    setErrorMsg(null);

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setStatus("error");
      setErrorMsg(f.errorMsg);
      return;
    }

    try {
      const res = await fetch("/api/recruiter-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setStatus("error");
        setErrorMsg(data.error || f.errorMsg);
      } else {
        sfx("fanfare");
        setStatus("success");
        setSubmittedRecipient({
          name: formData.name,
          company: formData.company,
        });
        setFormData({
          name: "",
          company: "",
          email: "",
          roleType: f.typeOptions[0] || "",
          domain: f.domainOptions[0] || "",
          startDate: "",
          message: "",
          bot_check: "",
        });
      }
    } catch {
      setStatus("error");
      setErrorMsg(f.errorMsg);
    }
  };

  const handleReset = () => {
    sfx("click");
    setStatus("idle");
    setErrorMsg(null);
  };

  const inputCls =
    "w-full bg-[#f8f8fa] dark:bg-[#10121a] border-2 border-ink text-ink font-mono text-[13px] font-medium px-3 py-2.5 outline-none focus:border-[#d97706] focus:ring-1 focus:ring-[#d97706] transition-colors placeholder:text-sub/60";

  return (
    <div
      className="w-full max-w-2xl mx-auto bg-card border-[3px] border-ink p-5 sm:p-7 shadow-pixelLg relative"
      style={{ maxWidth: 680 }}
    >
      {/* Retro Header Accent Corner */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-pixel text-[8.5px] uppercase px-2.5 py-1 bg-[#d97706] text-white border-2 border-ink tracking-wider shadow-[2px_2px_0_#000]">
          {f.badge}
        </span>
        <span className="font-pixel text-[8px] text-sub tracking-widest hidden sm:inline">
          {f.hudLevel}
        </span>
      </div>

      <h2 className="font-pixel text-[13px] sm:text-[15px] tracking-wider text-ink mb-2">
        {f.title}
      </h2>
      <p className="font-body text-[14px] text-sub leading-relaxed mb-6">
        {f.sub}
      </p>

      {status === "success" ? (
        <div className="bg-[#fef3c7] dark:bg-[#1f1d19] border-[3px] border-[#d97706] p-6 text-center shadow-[4px_4px_0_rgba(0,0,0,0.25)] animate-in fade-in zoom-in-95 duration-200">
          <div className="inline-block px-3 py-1 bg-[#d97706] text-white font-pixel text-[9px] border-2 border-ink mb-3 shadow-[2px_2px_0_#000]">
            {f.successBadge}
          </div>
          <h3 className="font-pixel text-[12px] sm:text-[14px] text-ink mb-3 tracking-wide">
            {f.successTitle}
          </h3>
          <p className="font-body text-[14px] text-ink leading-relaxed mb-4">
            {submittedRecipient
              ? `${submittedRecipient.name} (${submittedRecipient.company}) — `
              : ""}
            {f.successMsg}
          </p>
          <div className="p-3 bg-white/75 dark:bg-black/40 border-2 border-dashed border-[#d97706] mb-5 font-mono text-[12px] text-ink leading-normal">
            <div className="font-pixel text-[8px] text-[#d97706] mb-1">{f.autoTransmissionTitle}</div>
            {f.autoTransmissionSub}
          </div>
          <button
            type="button"
            onClick={handleReset}
            onMouseEnter={() => sfx("hover")}
            className="font-pixel text-[9px] bg-card hover:bg-folderyellow text-ink hover:text-black border-[3px] border-ink px-5 py-2.5 shadow-pixel hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] transition-[transform,background-color] duration-150 ease-out-quart cursor-pointer"
          >
            {f.successCta}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot (Anti-Spam) */}
          <div
            className="hidden opacity-0 h-0 w-0 absolute overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <label htmlFor="bot_check">Leave empty</label>
            <input
              id="bot_check"
              type="text"
              name="bot_check"
              value={formData.bot_check}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Row 1: Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quest-name"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.nameLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="quest-name"
                name="name"
                type="text"
                required
                placeholder={f.namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                onFocus={() => sfx("hover")}
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="quest-company"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.companyLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="quest-company"
                name="company"
                type="text"
                required
                placeholder={f.companyPlaceholder}
                value={formData.company}
                onChange={handleChange}
                onFocus={() => sfx("hover")}
                className={inputCls}
              />
            </div>
          </div>

          {/* Row 2: Email & Desired Start Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quest-email"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.emailLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="quest-email"
                name="email"
                type="email"
                required
                placeholder={f.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                onFocus={() => sfx("hover")}
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="quest-start-date"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.dateLabel}
              </label>
              <input
                id="quest-start-date"
                name="startDate"
                type="text"
                placeholder={f.datePlaceholder}
                value={formData.startDate}
                onChange={handleChange}
                onFocus={() => sfx("hover")}
                className={inputCls}
              />
            </div>
          </div>

          {/* Row 3: Role / Contract Type & Tech Domain */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quest-role-type"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.typeLabel}
              </label>
              <select
                id="quest-role-type"
                name="roleType"
                value={formData.roleType}
                onChange={handleChange}
                className={inputCls + " cursor-pointer"}
              >
                {f.typeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quest-domain"
                className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
              >
                {f.domainLabel}
              </label>
              <select
                id="quest-domain"
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                className={inputCls + " cursor-pointer"}
              >
                {f.domainOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 4: Mission Brief / Job Offer */}
          <div>
            <label
              htmlFor="quest-message"
              className="font-pixel text-[8px] sm:text-[8.5px] text-ink tracking-wider block mb-1.5 uppercase"
            >
              {f.messageLabel}
            </label>
            <textarea
              id="quest-message"
              name="message"
              rows={3}
              placeholder={f.messagePlaceholder}
              value={formData.message}
              onChange={handleChange}
              onFocus={() => sfx("hover")}
              className={inputCls + " resize-none"}
            />
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="bg-red-500/10 border-2 border-red-500 text-red-600 dark:text-red-400 p-3 font-mono text-[12.5px] leading-snug">
              ⚠ {errorMsg}
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={status === "submitting"}
            onMouseEnter={() => sfx("hover")}
            className={cn(
              "w-full bg-[#d97706] hover:bg-[#b45309] text-white font-pixel text-[10px] sm:text-[11px] py-3.5 px-4",
              "border-[3px] border-ink shadow-[4px_4px_0_#000] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#000]",
              "transition-[transform,background-color,box-shadow] duration-150 ease-out-quart cursor-pointer tracking-wider flex items-center justify-center gap-2",
              status === "submitting" && "opacity-75 cursor-wait"
            )}
          >
            {status === "submitting" ? f.submitting : f.submitBtn}
          </button>
        </form>
      )}
    </div>
  );
}
