import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import ProjectOverview from "@/pages/portfolio-details/sections/ProjectOverview";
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

  const ogImage = project?.cover_img?.trim() || project?.img;

  return (
    <>
      <PageMeta
        title={
          project ? `${project.title} — Case Study` : "H Moni - Project Details"
        }
        description={project?.description || project?.intro}
        image={ogImage ? getImgSrc(ogImage) : undefined}
      />
      <ProjectOverview project={project} />
    </>
  );
}
