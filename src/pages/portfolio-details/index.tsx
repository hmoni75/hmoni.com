import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import ProjectOverview from "@/pages/portfolio-details/sections/ProjectOverview";
import ProjectGallery from "@/pages/portfolio-details/sections/ProjectGallery";
import {
  findProjectInList,
  getImgSrc,
  getProjects,
  readCachedProjects,
  type Project,
} from "@/services/api";

export default function PortfolioDetailsPage() {
  const [searchParams] = useSearchParams();
  const idOrSlug = searchParams.get("id") || searchParams.get("slug");
  const [allProjects, setAllProjects] = useState<Project[]>(readCachedProjects);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [idOrSlug]);

  useEffect(() => {
    let active = true;
    getProjects()
      .then((all) => {
        if (!active || !Array.isArray(all) || all.length === 0) return;
        setAllProjects((prev) =>
          JSON.stringify(prev) === JSON.stringify(all) ? prev : all,
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [idOrSlug]);

  const project = useMemo(
    () => findProjectInList(allProjects, idOrSlug),
    [allProjects, idOrSlug],
  );

  const { related, prevProject, nextProject } = useMemo(() => {
    if (!project || allProjects.length === 0) {
      return {
        related: [] as Project[],
        prevProject: null as Project | null,
        nextProject: null as Project | null,
      };
    }
    const idx = allProjects.findIndex((p) => p.id === project.id);
    const others = allProjects.filter((p) => p.id !== project.id).slice(0, 3);
    const hasMultiple = allProjects.length > 1 && idx !== -1;
    const prev = hasMultiple
      ? allProjects[(idx - 1 + allProjects.length) % allProjects.length]
      : null;
    const next = hasMultiple
      ? allProjects[(idx + 1) % allProjects.length]
      : null;
    return {
      related: others.length > 0 ? others : allProjects.slice(0, 3),
      prevProject: prev && prev.id !== project.id ? prev : null,
      nextProject: next && next.id !== project.id ? next : null,
    };
  }, [allProjects, project]);

  return (
    <>
      <PageMeta
        title={
          project ? `${project.title} — Case Study` : "H Moni - Project Details"
        }
        description={project?.description || project?.intro}
        image={project?.img ? getImgSrc(project.img) : undefined}
      />
      <ProjectOverview
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
      <ProjectGallery projects={related} />
    </>
  );
}
