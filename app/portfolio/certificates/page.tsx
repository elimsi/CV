"use client";
import { useApp } from "../../providers";
import { links } from "@/lib/translations";
import SectionPage from "../../components/SectionPage";
import CertificateCard from "../../components/CertificateCard";

export default function CertificatesPage() {
  const { t } = useApp();
  return (
    <SectionPage title={t.certificates.title} wide>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-7 items-stretch">
        <CertificateCard
          item={{
            ...t.certificates.datacamp,
            tags: [...t.certificates.datacamp.tags],
            status: "completed",
            image: "/images/datacamp_ds_associate_badge_outline.png",
          }}
        />
        <CertificateCard
          item={{
            ...t.certificates.apiSecurity,
            tags: [...t.certificates.apiSecurity.tags],
            status: "completed",
            image: "/images/api_security_cert_preview.png",
            verifyUrl: links.certificates.apiSecurityCredly,
            pdf: links.certificates.apiSecurityPdf,
          }}
        />
        <CertificateCard
          item={{
            ...t.certificates.esith,
            tags: [...t.certificates.esith.tags],
            status: "inPrep",
            image: "/images/esith.png",
          }}
        />
        <CertificateCard
          item={{
            title: "",
            issuer: "",
            status: "locked",
            tags: [],
          }}
        />
      </div>
    </SectionPage>
  );
}
