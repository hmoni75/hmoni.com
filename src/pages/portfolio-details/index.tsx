import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import ProjectOverview from "@/pages/portfolio-details/sections/ProjectOverview";
import ProjectGallery from "@/pages/portfolio-details/sections/ProjectGallery";
import { DEFAULT_PROJECTS, getProjects, type Project } from "@/services/api";

function getInitialProjects(): Project[] {
  try {
    const cached = localStorage.getItem("hmoni_projects");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore invalid cache
  }
  return DEFAULT_PROJECTS;
}

export default function PortfolioDetailsPage() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState<Project[]>(getInitialProjects);

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const idParam = searchParams.get("id");
  const activeProject = useMemo(() => {
    if (idParam) {
      const found =
        projects.find((p) => String(p.id) === idParam) ||
        DEFAULT_PROJECTS.find((p) => String(p.id) === idParam);
      if (found) return found;
    }
    return projects[0] || DEFAULT_PROJECTS[0];
  }, [projects, idParam]);

  return (
    <>
      <PageMeta
        title={`${activeProject.title} — Case Study | H Moni`}
        description={
          activeProject.description ||
          activeProject.intro ||
          `Case study for ${activeProject.title} by H Moni.`
        }
      />
      <ProjectOverview project={activeProject} />
      <ProjectGallery
        currentProjectId={activeProject.id}
        projects={projects}
      />
    </>
  );
}

