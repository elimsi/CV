import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      company,
      email,
      roleType,
      domain,
      startDate,
      message,
      bot_check,
    } = body || {};

    // 1. Honeypot check (anti-spam)
    if (bot_check && bot_check.trim() !== "") {
      return NextResponse.json({ success: true, message: "Received" });
    }

    // 2. Validate required fields
    if (!name || !company || !email) {
      return NextResponse.json(
        { error: "Veuillez renseigner votre nom, votre entreprise et votre email." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Veuillez fournir une adresse email professionnelle valide." },
        { status: 400 }
      );
    }

    const cleanName = String(name).trim();
    const cleanCompany = String(company).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanRoleType = roleType ? String(roleType).trim() : "Stage PFE (Fin d'études 2027)";
    const cleanDomain = domain ? String(domain).trim() : "Data Engineering & ETL";
    const cleanStartDate = startDate ? String(startDate).trim() : "Février / Mars 2027";
    const cleanMessage = message ? String(message).trim() : "";
    const submittedAt = new Date().toISOString();

    const payload = {
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      roleType: cleanRoleType,
      domain: cleanDomain,
      startDate: cleanStartDate,
      message: cleanMessage,
      submittedAt,
      source: "Pixel RPG Portfolio - Recruiter Quest Board",
    };

    // 3. Persist locally to automation/recruiter_submissions.json
    try {
      const logFile = path.join(process.cwd(), "automation", "recruiter_submissions.json");
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(logFile, "utf8");
        existing = JSON.parse(raw);
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
      existing.unshift(payload);
      await fs.writeFile(logFile, JSON.stringify(existing, null, 2), "utf8");
    } catch (fsErr) {
      console.warn("[recruiter-contact local log warning]", fsErr);
    }

    // 4. Build dynamic Email 1 (NO Calendly, CV attached directly as PDF) and Email 2 (Case Studies + Calendly)
    const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/ismail-elkhobzi/15min";

    const alertSubject = `⚔️ [Quête Recruteur] ${cleanName} (${cleanCompany}) — ${cleanRoleType}`;
    const alertBody = [
      `Nouvelle soumission sur le Tableau des Quêtes Recruteur (@elimsi Portfolio) :`,
      ``,
      `• Recruteur : ${cleanName}`,
      `• Entreprise : ${cleanCompany}`,
      `• Email professionnel : ${cleanEmail}`,
      `• Type d'opportunité : ${cleanRoleType}`,
      `• Domaine ciblé : ${cleanDomain}`,
      `• Date souhaitée : ${cleanStartDate}`,
      ``,
      `• Descriptif / Lien de l'offre :`,
      cleanMessage || "Aucun message particulier",
      ``,
      `---`,
      `Reçu le : ${submittedAt}`,
      `Email 1 (Confirmation + CV PDF en pièce jointe) envoyé automatiquement au recruteur.`,
      `Email 2 (Études de cas Cegedim & Neo Motors + Calendly) programmé.`,
    ].join("\n");

    const email1Subject = `Merci pour votre message, ${cleanName} — Ismail EL KHOBZI | Ingénieur Génie Industriel & Data (ESITH)`;
    const email1Body = [
      `Bonjour ${cleanName},`,
      ``,
      `Je vous remercie chaleureusement d'avoir pris contact avec moi via mon portfolio concernant une opportunité chez ${cleanCompany}.`,
      ``,
      `Votre intérêt pour mon profil en ${cleanDomain} dans le cadre d'un « ${cleanRoleType} » (prévu pour ${cleanStartDate}) retient toute mon attention.`,
      ``,
      `Vous trouverez en pièce jointe de cet e-mail mon CV complet (Génie Industriel & Data Engineering) détaillant mon parcours à l'ESITH ainsi que mes réalisations chez Cegedim Maroc et Neo Motors.`,
      ``,
      `Je consulte les détails de votre proposition avec la plus grande attention et reviendrai vers vous personnellement sous 24 heures.`,
      ``,
      `Bien cordialement,`,
      ``,
      `Ismail EL KHOBZI`,
      `Élève-Ingénieur d'État en Génie Industriel — Business & Data Management (ESITH)`,
      `Email : ismail.elkhobzi@esith.net`,
      `LinkedIn : https://www.linkedin.com/in/ismail-el-khobzi`,
      `GitHub : https://github.com/elimsi`,
    ].join("\n");

    const email2Subject = `Suite à notre contact : 2 études de cas Data & Industrie pour ${cleanCompany} — Ismail EL KHOBZI`;
    const email2Body = [
      `Bonjour ${cleanName},`,
      ``,
      `Pour faire suite à mon précédent message concernant votre mission chez ${cleanCompany}, je souhaitais partager avec vous deux réalisations concrètes menées en entreprise qui illustrent ma démarche opérationnelle :`,
      ``,
      `1. Cegedim Maroc — Architecture Data Medallion (dbt / n8n) & Détection d'Anomalies ML :`,
      `• Refonte d'un pipeline ETL legacy vers une architecture événementielle (couches Bronze, Silver, Gold sous PostgreSQL) orchestrée par n8n et dbt.`,
      `• Déploiement d'un microservice FastAPI de détection d'anomalies en temps réel combinant Isolation Forest et explicabilité SHAP.`,
      ``,
      `2. Neo Motors Maroc — Modélisation Data Warehouse & Décisionnel Exécutif :`,
      `• Conception d'un Data Warehouse en étoile (Star Schema) et pipeline ETL PowerQuery multi-étapes.`,
      `• Création d'une suite de 4 tableaux de bord Power BI interactifs suivant 12 KPIs critiques et le framework de satisfaction client NPS.`,
      ``,
      `Mon objectif pour mon stage de fin d'études (PFE 2027) est d'apporter cette double compétence — rigueur du Génie Industriel (ESITH) et ingénierie Data moderne — aux projets de vos équipes. Je vous joins à nouveau mon CV complet en pièce jointe pour faciliter votre consultation.`,
      ``,
      `Seriez-vous disponible cette semaine pour un court échange de 15 minutes ?`,
      `👉 Réserver un créneau d'échange : ${calendlyUrl}`,
      ``,
      `Bien cordialement,`,
      ``,
      `Ismail EL KHOBZI`,
      `Élève-Ingénieur d'État en Génie Industriel — Business & Data Management (ESITH)`,
      `Email : ismail.elkhobzi@esith.net`,
      `LinkedIn : https://www.linkedin.com/in/ismail-el-khobzi`,
      `GitHub : https://github.com/elimsi`,
    ].join("\n");

    // 5. Read public/EL_KHOBZI_Ismail.pdf so we can send it as a real binary file (multipart/form-data) AND Base64 to n8n Cloud
    const cvFileName = "CV_Ismail_EL_KHOBZI_Ingenieur_Data_Genie_Industriel.pdf";
    let cvBuffer: Buffer | null = null;
    try {
      const cvPath = path.join(process.cwd(), "public", "EL_KHOBZI_Ismail.pdf");
      cvBuffer = await fs.readFile(cvPath);
    } catch (cvErr) {
      console.warn("[recruiter-contact CV read warning]", cvErr);
    }

    // Build Multipart FormData so n8n's Webhook Node receives the PDF natively in its binary `cv_pdf` property!
    const buildFormData = () => {
      const fd = new FormData();
      fd.append("name", cleanName);
      fd.append("company", cleanCompany);
      fd.append("email", cleanEmail);
      fd.append("roleType", cleanRoleType);
      fd.append("domain", cleanDomain);
      fd.append("startDate", cleanStartDate);
      fd.append("message", cleanMessage);
      fd.append("submittedAt", submittedAt);
      fd.append("alertSubject", alertSubject);
      fd.append("alertBody", alertBody);
      fd.append("email1Subject", email1Subject);
      fd.append("email1Body", email1Body);
      fd.append("email2Subject", email2Subject);
      fd.append("email2Body", email2Body);
      if (cvBuffer) {
        const pdfBlob = new Blob([new Uint8Array(cvBuffer)], { type: "application/pdf" });
        fd.append("cv_pdf", pdfBlob, cvFileName);
      }
      return fd;
    };

    // 6. Forward to n8n Cloud Webhook (ezioo.app.n8n.cloud)
    const prodWebhook = "https://ezioo.app.n8n.cloud/webhook/fcf353ef-9e08-4f6d-adc4-c3349e185788";
    const testWebhook = "https://ezioo.app.n8n.cloud/webhook-test/fcf353ef-9e08-4f6d-adc4-c3349e185788";
    const urlsToTry = Array.from(
      new Set([
        prodWebhook,
        testWebhook,
        process.env.N8N_WEBHOOK_URL,
        process.env.N8N_TEST_WEBHOOK_URL,
      ].filter(Boolean) as string[])
    );
    let n8nDispatched = false;
    let n8nStatus = 0;
    let dispatchedTo = "";

    for (const url of urlsToTry) {
      if (!url || !url.startsWith("http")) continue;
      try {
        const n8nRes = await fetch(url, {
          method: "POST",
          headers: {
            "X-Portfolio-Source": "elimsi-portfolio",
          },
          body: buildFormData(),
        });
        n8nStatus = n8nRes.status;
        if (n8nRes.ok) {
          n8nDispatched = true;
          dispatchedTo = url;
          console.log(`[n8n Cloud multipart webhook dispatched with cv_pdf binary] -> ${url} (HTTP ${n8nRes.status})`);
          break;
        }
      } catch {
        // Continue to fallback URL
      }
    }

    return NextResponse.json({
      success: true,
      n8nDispatched,
      dispatchedTo: dispatchedTo || null,
      n8nStatus,
      cvAttached: Boolean(cvBuffer),
      message: "Quête transmise avec succès à Ismail.",
      data: {
        company: cleanCompany,
        name: cleanName,
      },
    });
  } catch (err: unknown) {
    console.error("[recruiter-contact error]", err);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de l'envoi." },
      { status: 500 }
    );
  }
}
