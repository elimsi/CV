"use client";
import { useApp } from "../../providers";
import { links } from "@/lib/translations";
import SectionPage from "../../components/SectionPage";
import ProjectCard from "../../components/ProjectCard";

function CategoryHeader({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="font-pixel text-[11px] text-ink">{label}</div>
      <div className="h-1 bg-ink w-36" />
    </div>
  );
}

function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 items-start">{children}</div>;
}

export default function ProjectsPage() {
  const { t } = useApp();
  const items = t.projects.items;
  const cats = t.projects.categories;
  return (
    <SectionPage title={t.projects.title} wide>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <CategoryHeader label={cats.academic} />
          <CardGrid>
            <ProjectCard
              item={{ ...items.pathfinding, tags: [...items.pathfinding.tags], repo: links.repos.pathfinding, live: links.live.pathfinding }}
              images={["/images/pathfinding_result.png", "/images/pathfinding_map.png"]}
              imageAlt="Pathfinding & Route Optimization"
            />
            <ProjectCard
              item={{ ...items.battery_reliability, tags: [...items.battery_reliability.tags], report: links.live.battery_report }}
              images={["/images/battery_fig_p13_0.png", "/images/battery_fig_p16_0.png", "/images/battery_fig_p19_0.png"]}
              imageAlt="Battery Reliability & Weibull Modeling"
            />
            <ProjectCard
              item={{ ...items.survey_cih, tags: [...items.survey_cih.tags], report: links.live.cih_report, slides: links.live.cih_slides }}
              images={[
                "/images/survey_cih_p1.png",
                "/images/cih_rapport_p57_0.png",
                "/images/cih_rapport_p61_0.png",
                "/images/survey_cih_p13.png",
                "/images/survey_cih_p18.png"
              ]}
              imageAlt="Digital UX & Survey Methodology (CIH Bank)"
            />
          </CardGrid>
        </div>
        <div className="flex flex-col gap-5">
          <CategoryHeader label={cats.personal} />
          <CardGrid>
            <ProjectCard
              item={{ ...items.othello, tags: [...items.othello.tags], repo: links.repos.othello, live: links.live.othello }}
              images={["/images/othello_hud.png", "/images/othello_nodes_chart.png"]}
              imageAlt="AI Othello Game Engine"
            />
            <ProjectCard
              item={{ ...items.factory_ics, tags: [...items.factory_ics.tags], repo: links.repos.factory_ics }}
              image="/images/3d_factory_ics.png"
              imageAlt="3D Factory & ICS Simulation"
            />
          </CardGrid>
        </div>
      </div>
    </SectionPage>
  );
}
