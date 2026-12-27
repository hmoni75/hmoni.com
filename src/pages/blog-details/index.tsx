import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import Article from "@/pages/blog-details/sections/Article";
import RelatedArticles from "@/pages/blog-details/sections/RelatedArticles";
import {
  findBlogInList,
  getBlogs,
  getImgSrc,
  readCachedBlogs,
  type BlogItem,
} from "@/services/api";

export default function BlogDetailsPage() {
  const [searchParams] = useSearchParams();
  const slugOrId = searchParams.get("slug") || searchParams.get("id");
  const [allPosts, setAllPosts] = useState<BlogItem[]>(readCachedBlogs);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slugOrId]);

  useEffect(() => {
    let active = true;
    getBlogs()
      .then((all) => {
        if (!active || !Array.isArray(all) || all.length === 0) return;
        setAllPosts((prev) =>
          JSON.stringify(prev) === JSON.stringify(all) ? prev : all,
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slugOrId]);

  const post = useMemo(
    () => findBlogInList(allPosts, slugOrId),
    [allPosts, slugOrId],
  );

  const related = useMemo(() => {
    if (!post) return allPosts.slice(0, 4);
    return allPosts.filter((p) => p.id !== post.id).slice(0, 4);
  }, [allPosts, post]);

  return (
    <>
      <PageMeta
        title={
          post ? post.meta_title || post.title : "H Moni - Journal Article"
        }
        description={post?.meta_description || post?.excerpt}
        image={
          post?.og_image || post?.img
            ? getImgSrc(post.og_image || post.img)
            : undefined
        }
      />
      <Article post={post} allPosts={allPosts} />
      <RelatedArticles posts={related} />
    </>
  );
}
