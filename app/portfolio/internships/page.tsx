"use client";
import { useApp } from "../../providers";
import { links } from "@/lib/translations";
import SectionPage from "../../components/SectionPage";
import InternshipCard from "../../components/InternshipCard";

export default function InternshipsPage() {
  const { t } = useApp();
  const m = t.internships;
  return (
    <SectionPage title={m.title} sub={m.sub} wide>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
        <InternshipCard
          logo="/images/cegedim.png"
          title={m.cegedim2026.title} role={m.cegedim2026.role} desc={m.cegedim2026.desc} tags={[...m.cegedim2026.tags]}
          photo="/images/cegedim_global_architecture.png"
          status="completed" footer={m.handsOnLab}
          projects={[
            { title: m.cegedim2026.adLab.title, image: "/images/cegedim_dbt_medallion.png" },
            { title: m.cegedim2026.rag.title, desc: m.cegedim2026.rag.desc, image: "/images/cegedim_fastapi_flow.png", repo: links.repos.satellite },
          ]}
        />
        <InternshipCard
          logo="/images/neomotors.png"
          title={m.neomotors.title} role={m.neomotors.role} desc={m.neomotors.desc} tags={[...m.neomotors.tags]}
          photo="/images/neomotors_dashboard_1.png"
          status="completed"
          projects={[{
            title: m.neomotors.procurement.title,
            desc: m.neomotors.procurement.desc,
            image: "/images/neomotors_dashboard_2.png",
            repo: links.repos.campusops,
          }]}
        />
        <InternshipCard
          logo="/images/cegedim.png"
          title={m.talend.title} role={m.talend.role} desc={m.talend.desc} tags={[...m.talend.tags]}
          photo="/images/cegedim_talend_job_final.png"
          status="completed"
          projects={[{
            title: m.talend.batch.title,
            desc: m.talend.batch.desc,
            image: "/images/cegedim_talend_global_flow.png",
            repo: links.repos.dgi,
          }]}
        />
      </div>
    </SectionPage>
  );
}
