import { useEffect } from "react";

type Props = {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  noindex?: boolean;
};

export default function PageMeta({
  title,
  description = "H Moni — Official Portfolio & Creative Studio. Crafting high-performance digital experiences, UI/UX design, brand strategy, and modern web engineering.",
  image = "https://hmoni.com/assets/imgs/template/logo/logo-w-lg.png",
  url,
  noindex = false,
}: Props) {
  useEffect(() => {
    // 1. Dynamic Page Title
    const formattedTitle = title.includes("H Moni")
      ? title
      : `${title} | H Moni`;
    document.title = formattedTitle;

    const currentPath =
      typeof window !== "undefined" && window.location.pathname !== "/"
        ? window.location.pathname
        : "";
    const resolvedUrl = url || `https://hmoni.com${currentPath}`;

    // Canonical link element
    let canonical = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", resolvedUrl);

    // Helper to safely set meta tag content
    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let meta = document.querySelector(
        `meta[${attrName}="${attrVal}"]`,
      ) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attrName, attrVal);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    // 2. Standard Search Engine SEO Meta Tags
    setMeta("name", "description", description);
    setMeta(
      "name",
      "keywords",
      "H Moni, H Moni Portfolio, H Moni Official, Creative Studio, UI UX Designer, Full Stack Developer, Web Development",
    );
    setMeta("name", "author", "H Moni");
    setMeta(
      "name",
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    // 3. OpenGraph Social Auto-Marketing Tags (Facebook, LinkedIn, WhatsApp)
    setMeta("property", "og:site_name", "H Moni");
    setMeta("property", "og:title", formattedTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", resolvedUrl);

    // 4. Twitter Cards Auto-Marketing Meta Tags
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:site", "@hmoni");
    setMeta("name", "twitter:creator", "@hmoni");
    setMeta("name", "twitter:title", formattedTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
  }, [title, description, image, url, noindex]);

  return null;
}
