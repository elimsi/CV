"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import HackathonCard from "../../components/HackathonCard";

export default function HackathonsPage() {
  const { t } = useApp();
  const h = t.hackathons;
  return (
    <SectionPage title={h.title} sub={h.sub} wide>
      <div className="flex flex-col gap-7">
        <HackathonCard
          item={{
            ...h.actinspace,
            tags: [...h.actinspace.tags],
            image: "/images/workflow_act_in_space.png",
            gallery: ["/images/satelite.png"],
          }}
        />
        <HackathonCard
          item={{
            ...h.hackdays,
            tags: [...h.hackdays.tags],
            image: "/images/cegedim_n8n_workflow.png",
          }}
        />
        <HackathonCard
          item={{
            ...h.upcoming,
            tags: [...h.upcoming.tags],
            image: "/images/3d_factory_ics.png",
          }}
        />
      </div>
    </SectionPage>
  );
}
