import PageMeta from "@/seo/PageMeta";
import ArticleArchive from "@/pages/blog/sections/ArticleArchive";
import Newsletter from "@/pages/blog/sections/Newsletter";

export default function BlogPage() {
  return (
    <>
      <PageMeta
        title="The Journal — Blog & Insights | H Moni"
        description="Articles and practical insights on UI/UX design, design systems, visual direction, and digital product strategy by H Moni."
      />
      <ArticleArchive />
      <Newsletter />
    </>
  );
}

