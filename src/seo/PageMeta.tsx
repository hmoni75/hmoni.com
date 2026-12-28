import { useEffect, useState } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  getImgSrc,
  getSiteSettings,
  readCachedSiteSettings,
  type SiteSettings,
} from "@/services/api";

type Props = {
  title: string;
  description?: string;
  image?: string;
  url?: string;
};

export default function PageMeta({
  title,
  description,
  image,
  url = "https://hmoni.com",
}: Props) {
  const [settings, setSettings] = useState<SiteSettings>(() =>
    readCachedSiteSettings(),
  );

  useEffect(() => {
    let active = true;
    getSiteSettings().then((data) => {
      if (active && data) {
        setSettings(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const brand = settings.brandName || "H Moni";
    const resolvedDesc =
      description ||
      settings.metaDescription ||
      DEFAULT_SITE_SETTINGS.metaDescription ||
      "";
    const resolvedKeywords =
      settings.metaKeywords || DEFAULT_SITE_SETTINGS.metaKeywords || "";
    const rawImage =
      image || settings.ogImage || DEFAULT_SITE_SETTINGS.ogImage || "";
    const resolvedImage = rawImage
      ? getImgSrc(rawImage, DEFAULT_SITE_SETTINGS.ogImage || "")
      : "";

    const formattedTitle = title.includes(brand)
      ? title
      : `${title} | ${brand}`;
    document.title = formattedTitle;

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

    setMeta("name", "description", resolvedDesc);
    setMeta("name", "keywords", resolvedKeywords);
    setMeta("name", "author", brand);
    setMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    setMeta("property", "og:site_name", brand);
    setMeta("property", "og:title", formattedTitle);
    setMeta("property", "og:description", resolvedDesc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", resolvedImage);
    setMeta("property", "og:url", url);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:site", "@hmoni");
    setMeta("name", "twitter:creator", "@hmoni");
    setMeta("name", "twitter:title", formattedTitle);
    setMeta("name", "twitter:description", resolvedDesc);
    setMeta("name", "twitter:image", resolvedImage);
  }, [title, description, image, url, settings]);

  return null;
}
