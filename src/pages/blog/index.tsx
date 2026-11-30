import PageMeta from "@/seo/PageMeta";
import ArticleArchive from "@/pages/blog/sections/ArticleArchive";
import Newsletter from "@/pages/blog/sections/Newsletter";

export default function BlogPage() {
  return (
    <>
      <PageMeta title="H Moni - Blog" />
      <ArticleArchive />
      <Newsletter />
            
    </>
  );
}

