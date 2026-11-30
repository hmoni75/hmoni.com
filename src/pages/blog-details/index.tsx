import PageMeta from "@/seo/PageMeta";
import Article from "@/pages/blog-details/sections/Article";
import RelatedArticles from "@/pages/blog-details/sections/RelatedArticles";

export default function BlogDetailsPage() {
  return (
    <>
      <PageMeta title="H Moni - BlogDetails" />
      <Article />
      <RelatedArticles />
            
    </>
  );
}

