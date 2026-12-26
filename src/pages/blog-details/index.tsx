import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import Article from "@/pages/blog-details/sections/Article";
import RelatedArticles from "@/pages/blog-details/sections/RelatedArticles";
import {
  getBlogBySlugOrId,
  getImgSrc,
  type BlogItem,
} from "@/services/api";

export default function BlogDetailsPage() {
  const [searchParams] = useSearchParams();
  const slugOrId = searchParams.get("slug") || searchParams.get("id");
  const [post, setPost] = useState<BlogItem | null>(null);
  const [allPosts, setAllPosts] = useState<BlogItem[]>([]);

  useEffect(() => {
    let active = true;
    getBlogBySlugOrId(slugOrId).then(({ post: selected, all }) => {
      if (!active) return;
      setPost(selected);
      setAllPosts(all);
    });
    return () => {
      active = false;
    };
  }, [slugOrId]);

  const related = post
    ? allPosts.filter((p) => p.id !== post.id).slice(0, 4)
    : allPosts.slice(0, 4);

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
