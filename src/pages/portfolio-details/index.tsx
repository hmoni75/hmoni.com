import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import ProjectOverview from "@/pages/portfolio-details/sections/ProjectOverview";
import ProjectGallery from "@/pages/portfolio-details/sections/ProjectGallery";
import {
  getImgSrc,
  getProjectByIdOrSlug,
  getProjects,
  type Project,
} from "@/services/api";

export default function PortfolioDetailsPage() {
  const [searchParams] = useSearchParams();
  const idOrSlug = searchParams.get("id") || searchParams.get("slug");
  const [project, setProject] = useState<Project | null>(null);
  const [related, setRelated] = useState<Project[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all([getProjectByIdOrSlug(idOrSlug), getProjects()]).then(
      ([selected, all]) => {
        if (!active) return;
        setProject(selected);
        const others = all.filter((p) => p.id !== selected.id).slice(0, 3);
        setRelated(others.length > 0 ? others : all.slice(0, 3));
      },
    );
    return () => {
      active = false;
    };
  }, [idOrSlug]);

  return (
    <>
      <PageMeta
        title={
          project ? `${project.title} — Case Study` : "H Moni - Project Details"
        }
        description={project?.description || project?.intro}
        image={project?.img ? getImgSrc(project.img) : undefined}
      />
      <ProjectOverview project={project} />
      <ProjectGallery projects={related} />
    </>
  );
}
