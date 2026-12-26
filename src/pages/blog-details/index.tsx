import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import Article from "@/pages/blog-details/sections/Article";
import RelatedArticles from "@/pages/blog-details/sections/RelatedArticles";
import { DEFAULT_BLOGS, getBlogs, type BlogItem } from "@/services/api";

function getInitialBlogs(): BlogItem[] {
  try {
    const cached = localStorage.getItem("hmoni_blogs");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore invalid cache
  }
  return DEFAULT_BLOGS;
}

export default function BlogDetailsPage() {
  const [searchParams] = useSearchParams();
  const [blogs, setBlogs] = useState<BlogItem[]>(getInitialBlogs);

  useEffect(() => {
    let isMounted = true;
    getBlogs()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setBlogs(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const slugParam = searchParams.get("slug");
  const idParam = searchParams.get("id");

  const { activeArticle, prevArticle, nextArticle, relatedArticles } =
    useMemo(() => {
      const seen = new Set(blogs.map((b) => b.slug));
      const merged = [
        ...blogs,
        ...DEFAULT_BLOGS.filter((d) => !seen.has(d.slug)),
      ];
      const list = merged.length > 0 ? merged : DEFAULT_BLOGS;
      let idx = 0;
      if (slugParam) {
        const foundIdx = list.findIndex((b) => b.slug === slugParam);
        if (foundIdx !== -1) idx = foundIdx;
      } else if (idParam) {
        const foundIdx = list.findIndex((b) => String(b.id) === idParam);
        if (foundIdx !== -1) idx = foundIdx;
      }
      const current = list[idx] || DEFAULT_BLOGS[0];
      const navPool = blogs.length >= 2 && blogs.some((b) => b.slug === current.slug)
        ? blogs
        : list;
      const navIdx = Math.max(0, navPool.findIndex((b) => b.slug === current.slug));
      const prev = navPool[(navIdx - 1 + navPool.length) % navPool.length] || current;
      const next = navPool[(navIdx + 1) % navPool.length] || current;
      const related = list
        .filter((b) => b.slug !== current.slug)
        .slice(0, 4);
      return {
        activeArticle: current,
        prevArticle: prev,
        nextArticle: next,
        relatedArticles: related.length > 0 ? related : DEFAULT_BLOGS.slice(0, 4),
      };
    }, [blogs, slugParam, idParam]);

  return (
    <>
      <PageMeta
        title={`${activeArticle.title} | H Moni`}
        description={activeArticle.excerpt}
      />
      <Article
        article={activeArticle}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
      <RelatedArticles articles={relatedArticles} />
    </>
  );
}

