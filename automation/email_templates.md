# 🏰 Recruiter Conversion Funnel — Email Templates & Workflow Guide

Ce dossier contient l'ensemble des templates d'emails personnalisés et le workflow automatisé pour convertir les recruteurs et responsables RH visitant votre portfolio en entretiens de stage PFE ou opportunités d'ingénierie.

---

## 📌 Architecture du Funnel de Conversion

```
Recruiter Quest Form (Portfolio /contact)
        │
        ▼ (POST /api/recruiter-contact)
   n8n Webhook
        ├─────────────────────────────────────────────────┐
        ▼ (T = 0s)                                        ▼ (T = 0s)
[Discord / Telegram Alert]                        [Email 1: Confirmation Immédiate]
"Nouveau recruteur: [Nom] - [Entreprise]"        - Remerciement chaleureux & personnalisé
                                                 - Lien direct CV PDF (Portfolio & Cloud)
                                                 - Bouton réservation Calendly 15 min
                                                          │
                                                          ▼ (Attente 48h - 72h)
                                                 [Email 2: Value Drop & Études de Cas]
                                                 - Cas Cegedim: ETL Medallion + API Anomalies
                                                 - Cas Neo Motors: DWH & Suite Décisionnelle
                                                 - Proposition d'échange technique court
```

---

## ✉️ Email 1 (T+0) — Confirmation & Prise de Contact Rapide

**Déclencheur**: Dès la soumission du formulaire de quête recruteur.  
**Objectif**: Répondre instantanément (< 2 minutes), donner accès immédiat au CV à jour et proposer un créneau d'échange direct sans friction.

### Version Française (Défaut)
**Objet**: `Merci pour votre message, {{ $json.name }} — Ismail El Khobzi | Ingénieur Data & Génie Industriel`

```html
Bonjour {{ $json.name }},

Je vous remercie d'avoir pris le temps de me contacter via mon portfolio au sujet d'une opportunité chez {{ $json.company }}.

Votre intérêt pour mon profil en {{ $json.domain }} et le format "{{ $json.roleType }}" (prévu pour {{ $json.startDate }}) me fait très plaisir. J'ai bien reçu les détails de votre proposition :
« {{ $json.message }} »

Afin de vous donner tous les éléments pour évaluer notre adéquation :
1. Mon CV complet (Data & Génie Industriel) est consultable directement ici :
   👉 https://ismail-elkhobzi.vercel.app/cv.pdf (ou en pièce jointe de ce mail)

2. Si vous souhaitez convenir d'un premier échange informel de 15 minutes pour faire connaissance et discuter de vos enjeux :
   👉 Réserver un créneau : https://calendly.com/ismail-elkhobzi/15min

Je reste à votre entière disposition et reviendrai vers vous personnellement d'ici demain.

Bien cordialement,

Ismail El Khobzi
Élève-Ingénieur en Génie Industriel & Data | ESITH
Tél : +212 6 XX XX XX XX
LinkedIn : https://www.linkedin.com/in/ismail-elkhobzi
Portfolio : https://ismail-elkhobzi.vercel.app
```

### English Version
**Subject**: `Thank you for reaching out, {{ $json.name }} — Ismail El Khobzi | Data & Industrial Engineering`

```html
Dear {{ $json.name }},

Thank you for contacting me via my portfolio regarding an opportunity at {{ $json.company }}.

I am excited to learn more about the role in {{ $json.domain }} ("{{ $json.roleType }}", targeted for {{ $json.startDate }}).

Here are quick links to review my background:
1. Complete CV (Data & Industrial Engineering):
   👉 https://ismail-elkhobzi.vercel.app/cv.pdf

2. Schedule a quick 15-minute introductory call:
   👉 Book a slot: https://calendly.com/ismail-elkhobzi/15min

I will review your message thoroughly and get back to you personally within 24 hours.

Best regards,

Ismail El Khobzi
Data & Industrial Engineering Student | ESITH
LinkedIn: https://www.linkedin.com/in/ismail-elkhobzi
Portfolio: https://ismail-elkhobzi.vercel.app
```

---

## ✉️ Email 2 (T+48h à 72h) — Value Drop & Démonstration Technique

**Déclencheur**: 48 heures après la soumission initiale, si aucun rendez-vous n'a encore été pris ou en relance de valeur.  
**Objectif**: Démontrer la valeur métier et technique concrète à travers 2 réalisations d'envergure (Cegedim & Neo Motors) prouvant l'impact opérationnel.

### Version Française (Défaut)
**Objet**: `Suite à notre contact : 2 cas concrets Data & Industrie pour {{ $json.company }} — Ismail`

```html
Bonjour {{ $json.name }},

Pour faire suite à mon précédent message et nourrir votre réflexion sur les missions chez {{ $json.company }}, je souhaitais partager avec vous deux projets concrets menés en conditions réelles qui illustrent ma méthode de travail et mon impact :

1. Cegedim — Architecture ETL Medallion & Détection d'Anomalies par IA :
   • Contexte : Ingestion et transformation de flux massifs de données de santé et d'assurance.
   • Réalisation : Mise en place d'un pipeline Medallion (Bronze/Silver/Gold) avec dbt, n8n et Python, couplé à une API de détection d'anomalies en temps réel.
   • Impact : Fiabilisation des flux critiques et réduction de 40% des erreurs d'ingestion.

2. Neo Motors — Data Warehouse & Décisionnel Industriel :
   • Contexte : Suivi de la production et de la chaîne logistique automobile.
   • Réalisation : Modélisation dimensionnelle (Star Schema), création d'un DWH centralisé et conception d'une suite de 12 dashboards Power BI interactifs.
   • Impact : Visibilité en temps réel pour le comité de direction sur les cadences de production et les goulots d'étranglement.

Au-delà de la technique, ma double compétence en Génie Industriel (ESITH) et en Ingénierie des Données me permet de comprendre les enjeux métiers de {{ $json.company }} tout en déployant des solutions robustes et pérennes.

Seriez-vous disponible cette semaine pour un échange de 15 minutes ?
👉 Lien direct : https://calendly.com/ismail-elkhobzi/15min

Excellente journée à vous,

Ismail El Khobzi
Élève-Ingénieur en Génie Industriel & Data | ESITH
LinkedIn : https://www.linkedin.com/in/ismail-elkhobzi
```

---

## 🔔 Notification Immédiate Discord (Webhook)

À chaque soumission, le workflow envoie un webhook Discord avec une carte riche (Embed) :

```json
{
  "embeds": [
    {
      "title": "⚔️ Nouvelle Quête Recruteur Reçue !",
      "color": 14251782,
      "fields": [
        { "name": "👤 Recruteur", "value": "{{ $json.name }}", "inline": true },
        { "name": "🏢 Entreprise", "value": "{{ $json.company }}", "inline": true },
        { "name": "📧 Email", "value": "{{ $json.email }}", "inline": false },
        { "name": "🎯 Type de Mission", "value": "{{ $json.roleType }}", "inline": true },
        { "name": "⚡ Domaine", "value": "{{ $json.domain }}", "inline": true },
        { "name": "📅 Date Souhaitée", "value": "{{ $json.startDate }}", "inline": true },
        { "name": "💬 Message", "value": "{{ $json.message }}" }
      ],
      "footer": { "text": "Portfolio RPG Recruiter Funnel" },
      "timestamp": "{{ $json.submittedAt }}"
    }
  ]
}
```

---

## 🚀 Guide de Configuration n8n (Pas à Pas)

1. **Démarrer n8n** :
   - En local via Docker : `docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n docker.n8n.io/n8nio/n8n`
   - Ou sur votre instance cloud / n8n Cloud.

2. **Importer le workflow** :
   - Dans l'interface n8n, cliquez sur **Workflows** > **Import from File**.
   - Sélectionnez le fichier `automation/n8n_recruiter_funnel.json`.

3. **Configurer les identifiants** :
   - **Email (SMTP / Gmail / Resend)** : Renseignez vos accès pour l'envoi des emails.
   - **Discord Webhook** : Collez l'URL de votre salon Discord (Paramètres du salon > Intégrations > Webhooks).

4. **Connecter avec le Portfolio** :
   - Copiez l'URL de production du nœud Webhook n8n (ex: `https://votre-n8n.com/webhook/recruiter-quest`).
   - Ajoutez-la dans votre fichier `.env.local` du portfolio :
     ```env
     N8N_WEBHOOK_URL=https://votre-n8n.com/webhook/recruiter-quest
     ```
   - Redémarrez Next.js. Toute soumission sur `/contact` est maintenant automatiquement prise en charge !
