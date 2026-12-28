// Centralized Headless CMS API Client for hmoni.com
// Connects to qa.hmoni.com / manage.hmoni.com Next.js Admin Panel & MySQL CMS API
// with same-origin proxy support and resilient localStorage / default fallbacks.

const ENV_API_BASE = (
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_API_BASE_URL || ""
)
  .trim()
  .replace(/\/$/, "");

export const CMS_ORIGIN = ENV_API_BASE
  ? ENV_API_BASE.replace(/\/api$/, "")
  : "https://qa.hmoni.com";

function buildEndpoints(proxyName: string, apiPath: string): string[] {
  const list: string[] = [];
  if (ENV_API_BASE) {
    list.push(`${ENV_API_BASE}/${apiPath}`);
  }
  list.push(`/api/manage-${proxyName}`);
  list.push(`/api/manage-${proxyName}.php`);
  const qaUrl = `https://qa.hmoni.com/api/${apiPath}`;
  if (!list.includes(qaUrl)) list.push(qaUrl);
  const manageUrl = `https://manage.hmoni.com/api/${apiPath}`;
  if (!list.includes(manageUrl)) list.push(manageUrl);
  return list;
}

export function getImgSrc(
  img?: string,
  fallback = "/assets/imgs/pages/home-13/sec-3-img-1.webp",
): string {
  if (!img) return fallback;
  if (
    img.startsWith("http://") ||
    img.startsWith("https://") ||
    img.startsWith("data:")
  ) {
    return img;
  }
  if (img.startsWith("/uploads/") || img.startsWith("/storage/")) {
    return `${CMS_ORIGIN}${img}`;
  }
  if (img.startsWith("uploads/") || img.startsWith("storage/")) {
    return `${CMS_ORIGIN}/${img}`;
  }
  if (img.startsWith("/")) {
    return img;
  }
  return `/assets/imgs/pages/home-13/${img}`;
}

// -------------------------------------------------------------
// INTERFACES
// -------------------------------------------------------------
export interface HeroTile {
  id: number;
  title: string;
  subtitle?: string;
  img: string;
  link_url?: string;
  mod: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface HeroSectionConfig {
  heroPillText: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroPrimaryCtaText: string;
  heroPrimaryCtaLink: string;
  heroSecondaryCtaText: string;
  heroSecondaryCtaLink: string;
  heroMarqueeSpeed: string;
  heroPauseOnHover: string;
  heroShowCaptions: string;
}

export type SectionImageLayout = "auto" | "full" | "split" | "slider";

export interface ProjectSection {
  id: string;
  title: string;
  content_html: string;
  images: string[];
  image_layout?: SectionImageLayout;
}

export interface Project {
  id: number;
  slug?: string;
  title: string;
  category: string;
  location?: string;
  size?: string;
  service?: string;
  link?: string;
  demo_url?: string;
  img: string;
  cover_img?: string;
  status?: string;
  featured?: boolean;
  description?: string;
  tags?: string[];
  client?: string;
  release_date?: string;
  role?: string;
  duration?: string;
  intro?: string;
  challenge?: string;
  solution?: string;
  key_features?: string;
  outcome?: string;
  images?: string[];
  sections?: ProjectSection[];
}

export interface Service {
  id: number;
  num: string;
  title: string;
  desc: string;
  tags: string[];
  delay?: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface ProcessStep {
  id: number;
  step_num?: string;
  step_number?: number | string;
  title: string;
  desc?: string;
  description?: string;
  icon?: string;
  image_url?: string;
  img?: string;
  tags?: string[];
  delay?: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface ServicesProcessSectionConfig {
  servicesEyebrow: string;
  servicesHeadline: string;
  servicesLede: string;
  processEyebrow: string;
  processHeadline: string;
  aboutProcessEyebrow: string;
  aboutProcessTitle: string;
  aboutProcessLede: string;
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  stars: number;
  is_active?: boolean;
  sort_order?: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface SocialProofSectionConfig {
  homeTestimonialsEyebrow: string;
  homeTestimonialsTitle: string;
  homeTestimonialsLede: string;
  aboutTestimonialsEyebrow: string;
  aboutTestimonialsTitle: string;
  homeFaqEyebrow: string;
  homeFaqTitle: string;
  sharedFaqEyebrow: string;
  sharedFaqTitle: string;
  sharedFaqLede: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  title: string;
  plan_key: string;
  price: string;
  price_numeric?: string;
  billing_period?: string;
  description: string;
  badge?: string;
  is_popular: boolean;
  is_active?: boolean;
  button_text?: string;
  button_link?: string;
  features: string[];
  sort_order?: number;
}

export interface PricingSectionConfig {
  pricingEyebrow: string;
  pricingHeadline: string;
  pricingCustomTitle: string;
  pricingCustomBody: string;
  pricingContactCtaText: string;
  pricingContactCtaLink: string;
  pricingContactEmail: string;
  pricingContactPhone: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  handle: string;
}

export interface ExperienceItem {
  id: number;
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface StatItem {
  id: number;
  stat_key: string;
  label: string;
  number_value: string;
  suffix: string;
}

export interface TechStackItem {
  id: number;
  name: string;
  category: string;
  icon_url: string;
  proficiency: string;
}

export interface BlogItem {
  id: number;
  title: string;
  slug: string;
  category?: "design" | "photography" | "marketing" | string;
  tag?: string;
  excerpt: string;
  content: string;
  content_html?: string;
  reading_time?: number;
  author?: string;
  date?: string;
  date_str?: string;
  image?: string;
  img?: string;
  meta_title?: string;
  meta_description?: string;
  og_image?: string;
}

export type BlogPost = BlogItem;

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  date_str: string;
  is_read?: boolean;
  location?: string;
}

export interface SiteSettings {
  brandName?: string;
  tagline?: string;
  contactEmail?: string;
  contactPhone?: string;
  officeAddress?: string;
  studioAddress?: string;
  workingHours?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogImage?: string;
  [key: string]: string | undefined;
}

export interface CvMetadata {
  id?: number;
  filename?: string;
  file_size?: number;
  file_url?: string;
  title?: string;
}

function readCache<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // Ignore storage read errors
  }
  return fallback;
}

function writeCache(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function parseArrayField(val: unknown, jsonFallback?: unknown): string[] {
  if (Array.isArray(val)) return val.map(String).filter(Boolean);
  if (typeof jsonFallback === "string" && jsonFallback.trim()) {
    try {
      const parsed = JSON.parse(jsonFallback);
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      // Ignore malformed JSON
    }
  }
  if (typeof val === "string" && val.trim()) {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

// -------------------------------------------------------------
// 1. HERO CAROUSEL TILES
// -------------------------------------------------------------
const DEFAULT_HERO_TILES: HeroTile[] = [
  { id: 1, title: "Brand Identity Showcase", subtitle: "Brand Identity", img: "sec-1-tile-1.webp", link_url: "/portfolio", mod: "brand-1", is_active: true, sort_order: 1 },
  { id: 2, title: "Digital Product System", subtitle: "Product UI/UX", img: "sec-1-tile-2.webp", link_url: "/portfolio", mod: "neutral-100", is_active: true, sort_order: 2 },
  { id: 3, title: "Creative Editorial Layout", subtitle: "Art Direction", img: "sec-1-tile-3.webp", link_url: "/portfolio", mod: "neutral-800", is_active: true, sort_order: 3 },
  { id: 4, title: "UI/UX Design System", subtitle: "Design Tokens", img: "sec-1-tile-4.webp", link_url: "/portfolio", mod: "brand-2", is_active: true, sort_order: 4 },
  { id: 5, title: "Interactive Brand Story", subtitle: "Motion & Web", img: "sec-1-tile-5.webp", link_url: "/portfolio", mod: "neutral-300", is_active: true, sort_order: 5 },
  { id: 6, title: "Mobile Experience", subtitle: "Full-Stack App", img: "sec-1-tile-6.webp", link_url: "/portfolio", mod: "brand-1", is_active: true, sort_order: 6 },
];

export const DEFAULT_HERO_CONFIG: HeroSectionConfig = {
  heroPillText: "300+ Curated Projects",
  heroTitleLine1: "Pure Design.",
  heroTitleLine2: "Potent Storytelling",
  heroSubtitle:
    "Crafting high-converting digital products, brand systems, and full-stack web experiences for ambitious teams.",
  heroPrimaryCtaText: "Book a Call",
  heroPrimaryCtaLink: "/contact",
  heroSecondaryCtaText: "See Pricing",
  heroSecondaryCtaLink: "/pricing",
  heroMarqueeSpeed: "6000",
  heroPauseOnHover: "true",
  heroShowCaptions: "false",
};

function mapHeroTilesList(rawList: unknown[]): HeroTile[] {
  return rawList
    .map((item, idx): HeroTile => {
      if (typeof item === "string") {
        return {
          id: idx + 1,
          title: `Slide ${idx + 1}`,
          subtitle: "",
          img: item,
          link_url: "/portfolio",
          mod: "brand-1",
          is_active: true,
          sort_order: idx + 1,
        };
      }
      const obj = (item || {}) as Record<string, unknown>;
      return {
        id: Number(obj.id) || idx + 1,
        title: String(obj.title || obj.name || `Slide ${idx + 1}`),
        subtitle: String(obj.subtitle || obj.category || ""),
        img: String(
          obj.img ||
            obj.image ||
            obj.url ||
            obj.src ||
            obj.image_url ||
            obj.path ||
            "",
        ),
        link_url: String(obj.link_url || obj.link || "/portfolio"),
        mod: String(obj.mod || obj.style || "brand-1"),
        is_active:
          obj.is_active === undefined ? true : Boolean(obj.is_active),
        sort_order: Number(obj.sort_order) || idx + 1,
      };
    })
    .filter((t) => Boolean(t.img) && t.is_active !== false);
}

export async function getHeroTiles(): Promise<HeroTile[]> {
  for (const url of buildEndpoints("hero", "hero")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.tiles || json.data || json.hero || json.slides || json.images || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped = mapHeroTilesList(rawList);
        if (mapped.length > 0) {
          writeCache("hmoni_hero_tiles", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_hero_tiles", DEFAULT_HERO_TILES);
}

export async function getHeroSectionData(): Promise<{
  tiles: HeroTile[];
  config: HeroSectionConfig;
}> {
  const endpoints = buildEndpoints("hero", "hero").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );

  for (const url of endpoints) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.tiles || json.data || json.hero || [];
      const mappedTiles = Array.isArray(rawList) ? mapHeroTilesList(rawList) : [];
      const rawCfg =
        !Array.isArray(json) && json?.config && typeof json.config === "object"
          ? (json.config as Partial<HeroSectionConfig>)
          : null;

      if (mappedTiles.length > 0) {
        writeCache("hmoni_hero_tiles", mappedTiles);
      }
      if (rawCfg) {
        const mergedCfg: HeroSectionConfig = {
          ...DEFAULT_HERO_CONFIG,
          ...rawCfg,
        };
        writeCache("hmoni_hero_config", mergedCfg);
        return {
          tiles:
            mappedTiles.length > 0
              ? mappedTiles
              : readCache("hmoni_hero_tiles", DEFAULT_HERO_TILES),
          config: mergedCfg,
        };
      }
      if (mappedTiles.length > 0) {
        return {
          tiles: mappedTiles,
          config: readCache("hmoni_hero_config", DEFAULT_HERO_CONFIG),
        };
      }
    } catch {
      // Try next endpoint
    }
  }

  return {
    tiles: readCache("hmoni_hero_tiles", DEFAULT_HERO_TILES),
    config: readCache("hmoni_hero_config", DEFAULT_HERO_CONFIG),
  };
}

// -------------------------------------------------------------
// 2. PROJECTS & CASE STUDIES
// -------------------------------------------------------------
const DEFAULT_PROJECTS: Project[] = [
  {
    id: 1,
    slug: "the-obsidian-coastal-villa",
    title: "The Obsidian Coastal Villa",
    category: "Residential & Architecture",
    location: "Oslo, Norway",
    size: "12,400 Sq Ft",
    service: "Architecture & Interior",
    link: "/portfolio-details-1?id=1",
    img: "/assets/imgs/pages/home-13/sec-3-img-1.webp",
    status: "Published",
    featured: true,
    description: "Luxurious coastal residence with obsidian stone finishes.",
    tags: ["Architecture", "Interior", "Luxury"],
    client: "Obsidian Group",
    release_date: "2026",
    role: "Lead Designer & Architect",
    duration: "8 Weeks",
    intro: "Luxurious coastal residence with obsidian stone finishes and panoramic fjord views.",
    challenge:
      "Balancing raw Nordic basalt geometry with warm acoustic interiors capable of withstanding harsh coastal weather.",
    solution:
      "Engineered cantilevered timber-and-stone volumes paired with triple-glazed thermal framing and bespoke lighting.",
    outcome:
      "Delivered on schedule with architectural recognition and a 40% reduction in seasonal heating demand.",
    images: [
      "/assets/imgs/pages/img-177.webp",
      "/assets/imgs/pages/img-176.webp",
      "/assets/imgs/pages/img-178.webp",
    ],
  },
  {
    id: 2,
    slug: "atrium-of-quiet-light",
    title: "Atrium of Quiet Light",
    category: "Hospitality & Wellness",
    location: "Kyoto, Japan",
    size: "44,200 Sq Ft",
    service: "Master Planning",
    link: "/portfolio-details-1?id=2",
    img: "/assets/imgs/pages/home-13/sec-3-img-2.webp",
    status: "Published",
    featured: true,
    description: "Peaceful atrium hotel designed around natural daylight.",
    tags: ["Wellness", "Hotel", "Kyoto"],
    client: "Kyoto Wellness Retreat",
    release_date: "2026",
    role: "Spatial & Digital Experience Lead",
    duration: "10 Weeks",
    intro: "Peaceful atrium hotel and digital booking sanctuary designed around seasonal daylight.",
    challenge:
      "Translating quiet Japanese spatial hospitality into both physical wayfinding and a frictionless guest portal.",
    solution:
      "Crafted a calm editorial design system, cedar-inspired palette, and mobile concierge flow.",
    outcome: "Achieved 96% direct guest satisfaction and a 32% lift in direct suite bookings.",
    images: [
      "/assets/imgs/pages/img-178.webp",
      "/assets/imgs/pages/img-179.webp",
      "/assets/imgs/pages/img-180.webp",
    ],
  },
  {
    id: 3,
    slug: "stratum-cultural-pavilion",
    title: "Stratum Cultural Pavilion",
    category: "Cultural & Civic",
    location: "Milan, Italy",
    size: "118,300 Sq Ft",
    service: "Architecture & Engineering",
    link: "/portfolio-details-1?id=3",
    img: "/assets/imgs/pages/home-13/sec-3-img-3.webp",
    status: "Published",
    featured: true,
    description: "Multi-tier cultural space built for exhibitions.",
    tags: ["Milan", "Exhibition", "Civil"],
    client: "Fondazione Stratum",
    release_date: "2025",
    role: "Creative Director",
    duration: "12 Weeks",
    intro: "Multi-tier civic exhibition space and interactive visitor companion platform.",
    challenge:
      "Unifying physical exhibition halls with real-time digital ticketing and audio-visual storytelling.",
    solution:
      "Modular spatial identity, responsive web companion, and high-contrast typographic wayfinding.",
    outcome: "Welcomed over 180,000 visitors in its opening season.",
    images: [
      "/assets/imgs/pages/img-181.webp",
      "/assets/imgs/pages/img-182.webp",
      "/assets/imgs/pages/img-183.webp",
    ],
  },
];

function parseProjectSectionsField(
  direct: unknown,
  jsonStr: unknown,
): ProjectSection[] | undefined {
  let raw: unknown = direct;
  if (!Array.isArray(raw) && typeof jsonStr === "string" && jsonStr.trim()) {
    try {
      raw = JSON.parse(jsonStr);
    } catch {
      raw = undefined;
    }
  }
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const validLayouts = new Set<SectionImageLayout>([
    "auto",
    "full",
    "split",
    "slider",
  ]);
  const out: ProjectSection[] = [];
  raw.forEach((item, idx) => {
    if (!item || typeof item !== "object") return;
    const rec = item as Record<string, unknown>;
    const layout = String(rec.image_layout || "auto") as SectionImageLayout;
    out.push({
      id: String(rec.id || `sec-${idx + 1}`),
      title: String(rec.title ?? "").trim() || `Section ${idx + 1}`,
      content_html: String(rec.content_html ?? rec.content ?? "").trim(),
      images: Array.isArray(rec.images)
        ? rec.images.map((u) => String(u).trim()).filter(Boolean)
        : [],
      image_layout: validLayouts.has(layout) ? layout : "auto",
    });
  });
  return out.length > 0 ? out : undefined;
}

function mapRawProject(p: Record<string, unknown>, idx: number): Project {
  const id = Number(p.id) || idx + 1;
  const title = String(p.title || `Project ${idx + 1}`);
  const slug =
    String(p.slug || "") ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
    String(id);
  const demoUrl = String(p.demo_url || "");
  const rawLink = String(p.link || "");
  const internalLink =
    rawLink && rawLink.startsWith("/portfolio-details")
      ? rawLink.includes("?")
        ? rawLink
        : `/portfolio-details-1?id=${id}`
      : `/portfolio-details-1?id=${id}`;

  return {
    id,
    slug,
    title,
    category: String(p.category || "UI / UX Design"),
    location: String(p.location || p.loc || ""),
    size: String(p.size || ""),
    service: String(p.service || ""),
    link: internalLink,
    demo_url:
      demoUrl ||
      (rawLink.startsWith("http://") || rawLink.startsWith("https://")
        ? rawLink
        : ""),
    img: String(
      p.img || p.image || p.url || p.src || p.image_url || p.path || "",
    ),
    cover_img: String(
      p.cover_img || p.cover_image || p.details_cover || "",
    ).trim(),
    status: String(p.status || "Published"),
    featured:
      p.featured !== undefined && p.featured !== null
        ? p.featured !== false &&
          p.featured !== 0 &&
          p.featured !== "0" &&
          String(p.featured).toLowerCase() !== "false"
        : true,
    description: String(p.description || p.desc || ""),
    tags: parseArrayField(p.tags, p.tags_json),
    client: String(p.client || p.client_name || ""),
    release_date: String(p.release_date || p.year || p.date || ""),
    role: String(p.role || p.service || p.category || ""),
    duration: String(p.duration || p.size || ""),
    intro: String(p.intro || p.description || p.desc || ""),
    challenge: String(p.challenge || ""),
    solution: String(p.solution || ""),
    key_features: String(p.key_features || ""),
    outcome: String(p.outcome || ""),
    images: parseArrayField(p.images, p.images_json),
    sections: parseProjectSectionsField(p.sections, p.sections_json),
  };
}

export function readCachedProjects(): Project[] {
  return readCache("hmoni_projects", DEFAULT_PROJECTS);
}

export function findProjectInList(
  list: Project[],
  idOrSlug?: string | number | null,
): Project | null {
  if (!Array.isArray(list) || list.length === 0) return null;
  if (
    idOrSlug !== undefined &&
    idOrSlug !== null &&
    String(idOrSlug).trim() !== ""
  ) {
    const key = String(idOrSlug).trim();
    const numKey = Number(key);
    const found = list.find(
      (p) =>
        (Number.isFinite(numKey) && p.id === numKey) ||
        p.slug === key.toLowerCase(),
    );
    if (found) return found;
  }
  return list[0] || null;
}

export async function getProjects(): Promise<Project[]> {
  for (const url of buildEndpoints("projects", "projects")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.data || json.projects || json.items || [];
      if (Array.isArray(rawList)) {
        const mapped = rawList
          .map((p: Record<string, unknown>, idx: number) => mapRawProject(p, idx))
          .filter((p) => Boolean(p.title) && p.status !== "Draft");
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_projects", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_projects", DEFAULT_PROJECTS);
}

export async function getProjectByIdOrSlug(
  idOrSlug?: string | number | null,
): Promise<Project> {
  const all = await getProjects();
  return findProjectInList(all, idOrSlug) || DEFAULT_PROJECTS[0];
}

// -------------------------------------------------------------
// 3. SERVICES
// -------------------------------------------------------------
const DEFAULT_SERVICES: Service[] = [
  { id: 1, num: "01", title: "Brand Identity", desc: "Logo systems, type pairings, color, and visual language that travels across every touchpoint.", tags: ["Logo", "Type system", "Guidelines"], delay: "0.05" },
  { id: 2, num: "02", title: "Web Design", desc: "Marketing sites, portfolios, and product pages designed in Figma and ready for development.", tags: ["Landing", "Portfolio", "Marketing"], delay: "0.1" },
  { id: 3, num: "03", title: "Webflow & Framer", desc: "Hand-built no-code sites with motion, CMS, and clean structure you can actually maintain.", tags: ["Framer", "Webflow", "CMS"], delay: "0.15" },
  { id: 4, num: "04", title: "Product UI/UX", desc: "Dashboards, onboarding flows, and product surfaces — clear, considered, ready for engineering.", tags: ["Dashboard", "App UI", "Flows"], delay: "0.2" },
  { id: 5, num: "05", title: "Art Direction", desc: "Visual systems, photography direction, and editorial layouts for brands that need a point of view.", tags: ["Editorial", "Photography", "Style"], delay: "0.25" },
  { id: 6, num: "06", title: "Front-End Build", desc: "Pixel-perfect React or Next.js builds, accessible by default and shipped with care.", tags: ["React", "Next.js", "Tailwind"], delay: "0.3" },
];

export const DEFAULT_SERVICES_PROCESS_CONFIG: ServicesProcessSectionConfig = {
  servicesEyebrow: "SERVICES",
  servicesHeadline: "What I do, with intention.",
  servicesLede:
    "A focused set of services designed to help brands look sharp, ship fast, and grow with confidence — no fluff, no filler.",
  processEyebrow: "PROCESS PHILOSOPHY",
  processHeadline: "Deep Strategy. Pure Craft. Fast Dev.",
  aboutProcessEyebrow: "Step by step",
  aboutProcessTitle: "My Process",
  aboutProcessLede:
    "I integrate strategic discovery, expressive UI/UX craft, and production-grade engineering to build resilient digital products.",
};

function mapServicesList(rawList: unknown[]): Service[] {
  return rawList
    .map((raw, idx): Service => {
      const s = (raw || {}) as Record<string, unknown>;
      const tagsArr = parseArrayField(s.tags, s.tags_json);
      const isActive =
        s.is_active === undefined || s.is_active === null
          ? true
          : s.is_active !== false &&
            s.is_active !== 0 &&
            s.is_active !== "0" &&
            String(s.is_active).toLowerCase() !== "false";
      return {
        id: Number(s.id) || idx + 1,
        num: String(s.num || s.step_num || String(idx + 1).padStart(2, "0")),
        title: String(s.title || s.name || `Service ${idx + 1}`).trim(),
        desc: String(s.desc || s.desc_text || s.description || s.summary || ""),
        tags: tagsArr,
        delay: String(s.delay || `${(0.05 * (idx + 1)).toFixed(2)}`),
        is_active: isActive,
        sort_order: Number(s.sort_order) || idx + 1,
      };
    })
    .filter((s) => Boolean(s.title) && s.is_active !== false);
}

export function readCachedServices(): Service[] {
  return readCache("hmoni_services", DEFAULT_SERVICES);
}

export function readCachedServicesProcessConfig(): ServicesProcessSectionConfig {
  return readCache(
    "hmoni_services_process_config",
    DEFAULT_SERVICES_PROCESS_CONFIG,
  );
}

export async function getServices(): Promise<Service[]> {
  for (const url of buildEndpoints("services", "services")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.services || json.data || json.items || [];
      if (Array.isArray(rawList)) {
        const mapped = mapServicesList(rawList);
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_services", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_services", DEFAULT_SERVICES);
}

export async function getServicesSectionData(): Promise<{
  services: Service[];
  config: ServicesProcessSectionConfig;
}> {
  const endpoints = buildEndpoints("services", "services").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.services || json.data || json.items || [];
      const hasList = Array.isArray(rawList);
      const mapped = hasList ? mapServicesList(rawList) : [];
      const rawCfg =
        !isDirectArray && json?.config && typeof json.config === "object"
          ? (json.config as Partial<ServicesProcessSectionConfig>)
          : null;

      if (mapped.length > 0 || isDirectArray || Boolean(rawCfg)) {
        if (hasList) writeCache("hmoni_services", mapped);
        const mergedCfg: ServicesProcessSectionConfig = {
          ...readCachedServicesProcessConfig(),
          ...(rawCfg || {}),
        };
        if (rawCfg) writeCache("hmoni_services_process_config", mergedCfg);
        return {
          services: hasList ? mapped : readCachedServices(),
          config: mergedCfg,
        };
      }
    } catch {
      // Try next endpoint
    }
  }
  return {
    services: readCachedServices(),
    config: readCachedServicesProcessConfig(),
  };
}

// -------------------------------------------------------------
// 4. PRICING PLANS
// -------------------------------------------------------------
const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: "Starter",
    title: "Starter",
    plan_key: "starter",
    price: "$1,200",
    billing_period: "/monthly",
    description: "A solid digital foundation focused on clarity, usability, and performance essentials.",
    badge: "",
    is_popular: false,
    button_text: "Get Started",
    button_link: "/contact",
    features: [
      "Digital strategy setup",
      "Digital audit & Insights",
      "Positioning & Messaging",
      "SEO & Technical setup",
      "Analytics tracking",
    ],
  },
  {
    id: 2,
    name: "Growth",
    title: "Growth",
    plan_key: "growth",
    price: "$2,800",
    billing_period: "/monthly",
    description: "A performance-driven plan to accelerate acquisition and conversion.",
    badge: "MOST POPULAR",
    is_popular: true,
    button_text: "Choose Growth",
    button_link: "/contact",
    features: [
      "Growth strategy",
      "Conversion optimization",
      "SEO & Content performance",
      "Campaign setup & Reporting",
      "Advance analytics tracking",
    ],
  },
  {
    id: 3,
    name: "Scale",
    title: "Scale",
    plan_key: "scale",
    price: "$3,600",
    billing_period: "/monthly",
    description: "A long-term digital partnership for sustainable growth at scale.",
    badge: "",
    is_popular: false,
    button_text: "Scale Your Business",
    button_link: "/contact",
    features: [
      "Full strategy & execution",
      "Dedicated success manager",
      "Advanced SEO & content",
      "Multi-channel campaigns",
      "Custom reporting & insights",
    ],
  },
];

export const DEFAULT_PRICING_CONFIG: PricingSectionConfig = {
  pricingEyebrow: "price & plans",
  pricingHeadline:
    "Strategic pricing plans built to align digital efforts with your business goals",
  pricingCustomTitle: "Need custom pricing?",
  pricingCustomBody:
    "Tell me about your goals, challenges, and timeline. I'll craft a tailored solution that fits your needs and budget.",
  pricingContactCtaText: "Get in touch",
  pricingContactCtaLink: "/contact",
  pricingContactEmail: "hello@hmoni.com",
  pricingContactPhone: "+8801931488975",
};

function mapPricingPlansList(rawList: unknown[]): PricingPlan[] {
  return rawList
    .map((raw, idx): PricingPlan => {
      const p = (raw || {}) as Record<string, unknown>;
      let featuresArr: string[] = [];
      if (Array.isArray(p.features)) {
        featuresArr = p.features.map((f) => String(f).trim()).filter(Boolean);
      } else if (typeof p.features_json === "string") {
        featuresArr = parseArrayField(undefined, p.features_json);
      } else if (typeof p.features === "string") {
        featuresArr = p.features
          .split("\n")
          .map((f) => f.trim())
          .filter(Boolean);
      }
      const badgeStr = String(p.badge ?? "").trim();
      const hasExplicitPop = p.is_popular !== undefined && p.is_popular !== null;
      const isPop = hasExplicitPop
        ? p.is_popular === true ||
          p.is_popular === 1 ||
          p.is_popular === "1" ||
          String(p.is_popular).toLowerCase() === "true"
        : badgeStr.toLowerCase().includes("popular");
      const isActive =
        p.is_active === undefined || p.is_active === null
          ? true
          : p.is_active !== false &&
            p.is_active !== 0 &&
            p.is_active !== "0" &&
            String(p.is_active).toLowerCase() !== "false";
      const title = String(p.title || p.name || `Plan ${idx + 1}`).trim();
      return {
        id: Number(p.id) || idx + 1,
        name: String(p.name || title),
        title,
        plan_key: String(p.plan_key || p.key || title.toLowerCase()),
        price: String(p.price || `$${p.price_numeric || "1,200"}`),
        price_numeric: String(p.price_numeric || ""),
        billing_period: String(p.billing_period ?? "/monthly"),
        description: String(p.description || p.desc || ""),
        badge: isPop ? badgeStr || "MOST POPULAR" : badgeStr,
        is_popular: isPop,
        is_active: isActive,
        button_text: p.button_text
          ? String(p.button_text).replace(/[^\x20-\x7E]/g, "").trim() ||
            "Get Started"
          : "Get Started",
        button_link: String(p.button_link || "/contact").trim() || "/contact",
        features: featuresArr,
        sort_order: Number(p.sort_order) || idx + 1,
      };
    })
    .filter((p) => Boolean(p.title) && p.is_active !== false);
}

export function readCachedPricingPlans(): PricingPlan[] {
  return readCache("hmoni_pricing_plans", DEFAULT_PRICING_PLANS);
}

export function readCachedPricingConfig(): PricingSectionConfig {
  return readCache("hmoni_pricing_config", DEFAULT_PRICING_CONFIG);
}

export async function getPricingPlans(): Promise<PricingPlan[]> {
  for (const url of buildEndpoints("pricing", "pricing")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.plans || json.data || json.pricing || [];
      if (Array.isArray(rawList)) {
        const mapped = mapPricingPlansList(rawList);
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_pricing_plans", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_pricing_plans", DEFAULT_PRICING_PLANS);
}

export async function getPricingSectionData(): Promise<{
  plans: PricingPlan[];
  config: PricingSectionConfig;
}> {
  const endpoints = buildEndpoints("pricing", "pricing").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );

  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.plans || json.data || json.pricing || [];
      const hasPlansArray = Array.isArray(rawList);
      const mappedPlans = hasPlansArray ? mapPricingPlansList(rawList) : [];
      const rawCfg =
        !isDirectArray && json?.config && typeof json.config === "object"
          ? (json.config as Partial<PricingSectionConfig>)
          : null;

      if (mappedPlans.length > 0 || isDirectArray || Boolean(rawCfg)) {
        if (hasPlansArray) {
          writeCache("hmoni_pricing_plans", mappedPlans);
        }
        const mergedCfg: PricingSectionConfig = {
          ...readCachedPricingConfig(),
          ...(rawCfg || {}),
        };
        if (rawCfg) {
          writeCache("hmoni_pricing_config", mergedCfg);
        }
        return {
          plans: hasPlansArray ? mappedPlans : readCachedPricingPlans(),
          config: mergedCfg,
        };
      }
    } catch {
      // Try next endpoint
    }
  }

  return {
    plans: readCachedPricingPlans(),
    config: readCachedPricingConfig(),
  };
}

// -------------------------------------------------------------
// 5. PROCESS PHILOSOPHY
// -------------------------------------------------------------
const DEFAULT_PROCESS: ProcessStep[] = [
  { id: 1, step_num: "01", step_number: 1, title: "Discovery & Alignment", desc: "Uncovering core business goals, user needs, and architectural direction.", tags: ["Strategy", "Audit", "Goals"], img: "/assets/imgs/pages/img-138.webp", delay: "0.05" },
  { id: 2, step_num: "02", step_number: 2, title: "Architecture & UX", desc: "Building wireframes, content hierarchy, and intuitive user journeys.", tags: ["Wireframe", "UX Research", "Flows"], img: "/assets/imgs/pages/img-139.webp", delay: "0.15" },
  { id: 3, step_num: "03", step_number: 3, title: "Visual Direction & UI", desc: "Crafting elevated UI components, micro-animations, and visual systems.", tags: ["Figma", "Design System", "Motion"], img: "/assets/imgs/pages/img-140.webp", delay: "0.25" },
  { id: 4, step_num: "04", step_number: 4, title: "Production Build & Launch", desc: "Developing clean React/Next.js code, performing QA tests, and shipping to production.", tags: ["React", "Testing", "Deploy"], img: "/assets/imgs/pages/img-141.webp", delay: "0.35" },
];

function mapProcessStepsList(rawList: unknown[]): ProcessStep[] {
  const defaultImgs = [
    "/assets/imgs/pages/home-12/sec-4-process-10.png",
    "/assets/imgs/pages/home-12/sec-4-process-12.png",
    "/assets/imgs/pages/home-12/sec-4-process-11.png",
    "/assets/imgs/pages/img-141.webp",
  ];
  return rawList
    .map((raw, idx): ProcessStep => {
      const p = (raw || {}) as Record<string, unknown>;
      const numVal = String(
        p.step_number || p.step_num || String(idx + 1).padStart(2, "0"),
      );
      const imgVal = String(
        p.img || p.image || p.image_url || defaultImgs[idx % defaultImgs.length],
      );
      const desc = String(p.desc || p.desc_text || p.description || p.summary || "");
      const isActive =
        p.is_active === undefined || p.is_active === null
          ? true
          : p.is_active !== false &&
            p.is_active !== 0 &&
            p.is_active !== "0" &&
            String(p.is_active).toLowerCase() !== "false";
      return {
        id: Number(p.id) || idx + 1,
        step_num: numVal.padStart(2, "0"),
        step_number: numVal,
        title: String(p.title || p.name || `Step ${idx + 1}`).trim(),
        desc,
        description: desc,
        icon: String(p.icon || ""),
        image_url: String(p.image_url || ""),
        img: imgVal,
        tags: parseArrayField(p.tags, p.tags_json),
        delay: String(p.delay || `${(0.05 + idx * 0.1).toFixed(2)}`),
        is_active: isActive,
        sort_order: Number(p.sort_order) || idx + 1,
      };
    })
    .filter((p) => Boolean(p.title) && p.is_active !== false);
}

export function readCachedProcessSteps(): ProcessStep[] {
  return readCache("hmoni_process", DEFAULT_PROCESS);
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  for (const url of buildEndpoints("process", "process")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.steps || json.data || json.process || [];
      if (Array.isArray(rawList)) {
        const mapped = mapProcessStepsList(rawList);
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_process", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_process", DEFAULT_PROCESS);
}

export async function getProcessSectionData(): Promise<{
  steps: ProcessStep[];
  config: ServicesProcessSectionConfig;
}> {
  const endpoints = buildEndpoints("process", "process").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.steps || json.data || json.process || [];
      const hasList = Array.isArray(rawList);
      const mapped = hasList ? mapProcessStepsList(rawList) : [];
      const rawCfg =
        !isDirectArray && json?.config && typeof json.config === "object"
          ? (json.config as Partial<ServicesProcessSectionConfig>)
          : null;

      if (mapped.length > 0 || isDirectArray || Boolean(rawCfg)) {
        if (hasList) writeCache("hmoni_process", mapped);
        const mergedCfg: ServicesProcessSectionConfig = {
          ...readCachedServicesProcessConfig(),
          ...(rawCfg || {}),
        };
        if (rawCfg) writeCache("hmoni_services_process_config", mergedCfg);
        return {
          steps: hasList ? mapped : readCachedProcessSteps(),
          config: mergedCfg,
        };
      }
    } catch {
      // Try next endpoint
    }
  }
  return {
    steps: readCachedProcessSteps(),
    config: readCachedServicesProcessConfig(),
  };
}

// -------------------------------------------------------------
// 6. TESTIMONIALS & SOCIAL PROOF SECTION CONFIG
// -------------------------------------------------------------
export const DEFAULT_SOCIAL_PROOF_CONFIG: SocialProofSectionConfig = {
  homeTestimonialsEyebrow: "TESTIMONIAL",
  homeTestimonialsTitle: "Kind words from the people I’ve worked with",
  homeTestimonialsLede:
    "See how I’ve shaped brands through strategic insight, daring design, and high-impact work that resonates with audiences and delivers lasting results.",
  aboutTestimonialsEyebrow: "TESTIMONIALS",
  aboutTestimonialsTitle: "Hear From My Happy Customers",
  homeFaqEyebrow: "FAQ",
  homeFaqTitle: "Frequently Asked Questions.",
  sharedFaqEyebrow: "FAQ",
  sharedFaqTitle: "Frequently Asked Questions",
  sharedFaqLede:
    "Your questions about my process, services, and workflow—answered.",
};

export function readCachedSocialProofConfig(): SocialProofSectionConfig {
  return {
    ...DEFAULT_SOCIAL_PROOF_CONFIG,
    ...readCache("hmoni_social_proof_config", DEFAULT_SOCIAL_PROOF_CONFIG),
  };
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: "Alexander Wright",
    role: "Founder & CEO",
    company: "Obsidian Group",
    content:
      "H Moni delivered an exceptional digital platform that elevated our entire brand identity. Precision and speed in execution!",
    avatar: "/assets/imgs/template/avatar/avatar-6.webp",
    stars: 5,
    is_active: true,
    sort_order: 1,
  },
  {
    id: 2,
    author: "Elena Rostova",
    role: "Design Director",
    company: "Kyoto Wellness Retreat",
    content:
      "The attention to typography, micro-interactions, and responsive layout is world-class. Highly recommended!",
    avatar: "/assets/imgs/template/avatar/avatar-7.webp",
    stars: 5,
    is_active: true,
    sort_order: 2,
  },
  {
    id: 3,
    author: "Marcus Vance",
    role: "VP of Product",
    company: "Studio Kinetic",
    content:
      "A rare combination of technical expertise and artistic vision. From Figma prototypes to production React code, everything shipped seamlessly.",
    avatar: "/assets/imgs/template/avatar/avatar-8.webp",
    stars: 5,
    is_active: true,
    sort_order: 3,
  },
];

function mapTestimonialsList(rawList: unknown[]): Testimonial[] {
  return (rawList as Record<string, unknown>[])
    .map((t, idx) => {
      const isActive =
        t.is_active === undefined || t.is_active === null
          ? true
          : t.is_active !== false &&
            t.is_active !== 0 &&
            t.is_active !== "0" &&
            String(t.is_active).toLowerCase() !== "false";
      return {
        id: Number(t.id) || idx + 1,
        author: String(
          t.author || t.client_name || t.name || `Client ${idx + 1}`,
        ).trim(),
        role: String(t.role || t.position || t.designation || "").trim(),
        company: String(t.company || t.client_title || "").trim(),
        content: String(
          t.content || t.comment || t.quote || t.description || "",
        ).trim(),
        avatar: String(t.avatar || t.image || t.avatar_url || "").trim(),
        stars: Math.min(5, Math.max(1, Number(t.stars || t.rating || 5))),
        is_active: isActive,
        sort_order: Number(t.sort_order) || idx + 1,
      };
    })
    .filter((t) => Boolean(t.content) && t.is_active !== false);
}

export function readCachedTestimonials(): Testimonial[] {
  return readCache("hmoni_testimonials", DEFAULT_TESTIMONIALS);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  for (const url of buildEndpoints("testimonials", "testimonials")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.items || json.data || json.testimonials || [];
      if (Array.isArray(rawList)) {
        const mapped = mapTestimonialsList(rawList);
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_testimonials", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCachedTestimonials();
}

export async function getTestimonialsSectionData(): Promise<{
  items: Testimonial[];
  config: SocialProofSectionConfig;
}> {
  const endpoints = buildEndpoints("testimonials", "testimonials").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.items || json.data || json.testimonials || [];
      const hasList = Array.isArray(rawList);
      const mapped = hasList ? mapTestimonialsList(rawList) : [];
      const rawCfg =
        !isDirectArray && json?.config && typeof json.config === "object"
          ? (json.config as Partial<SocialProofSectionConfig>)
          : null;

      if (mapped.length > 0 || isDirectArray || Boolean(rawCfg)) {
        if (hasList) writeCache("hmoni_testimonials", mapped);
        const mergedCfg: SocialProofSectionConfig = {
          ...readCachedSocialProofConfig(),
          ...(rawCfg || {}),
        };
        if (rawCfg) writeCache("hmoni_social_proof_config", mergedCfg);
        return {
          items: hasList ? mapped : readCachedTestimonials(),
          config: mergedCfg,
        };
      }
    } catch {
      // Try next endpoint
    }
  }
  return {
    items: readCachedTestimonials(),
    config: readCachedSocialProofConfig(),
  };
}

// -------------------------------------------------------------
// 7. FAQS
// -------------------------------------------------------------
const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 1,
    question: "How long does a typical project take?",
    answer:
      "Focused design or landing page sprints take 1–2 weeks, while full custom web applications and design systems typically take 3–6 weeks with clear weekly milestones.",
    category: "Timeline",
    is_active: true,
    sort_order: 1,
  },
  {
    id: 2,
    question: "What does the collaboration process look like?",
    answer:
      "I start with a kickoff call to align on goals, then move into structured sprints with async updates and weekly reviews so you always know what is shipping next.",
    category: "Process",
    is_active: true,
    sort_order: 2,
  },
  {
    id: 3,
    question: "Who will be my main point of contact?",
    answer:
      "You work directly with me from discovery through launch — no account managers, no handoff gaps, and fast turnaround.",
    category: "General",
    is_active: true,
    sort_order: 3,
  },
  {
    id: 4,
    question: "What is included in the final delivery?",
    answer:
      "You receive production-ready source code, Figma design systems, deployment setup, documentation, and post-launch support.",
    category: "Delivery",
    is_active: true,
    sort_order: 4,
  },
];

function mapFaqsList(rawList: unknown[]): FaqItem[] {
  return (rawList as Record<string, unknown>[])
    .map((f, idx) => {
      const isActive =
        f.is_active === undefined || f.is_active === null
          ? true
          : f.is_active !== false &&
            f.is_active !== 0 &&
            f.is_active !== "0" &&
            String(f.is_active).toLowerCase() !== "false";
      return {
        id: Number(f.id) || idx + 1,
        question: String(f.question || f.q || "").trim(),
        answer: String(f.answer || f.a || "").trim(),
        category: String(f.category || f.type || "General").trim(),
        is_active: isActive,
        sort_order: Number(f.sort_order) || idx + 1,
      };
    })
    .filter((f) => Boolean(f.question) && f.is_active !== false);
}

export function readCachedFaqs(): FaqItem[] {
  return readCache("hmoni_faqs", DEFAULT_FAQS);
}

export async function getFaqs(): Promise<FaqItem[]> {
  for (const url of buildEndpoints("faqs", "faqs")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.items || json.data || json.faqs || [];
      if (Array.isArray(rawList)) {
        const mapped = mapFaqsList(rawList);
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_faqs", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCachedFaqs();
}

export async function getFaqsSectionData(): Promise<{
  items: FaqItem[];
  config: SocialProofSectionConfig;
}> {
  const endpoints = buildEndpoints("faqs", "faqs").map((u) =>
    u.includes("?") ? `${u}&includeConfig=1` : `${u}?includeConfig=1`,
  );
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.items || json.data || json.faqs || [];
      const hasList = Array.isArray(rawList);
      const mapped = hasList ? mapFaqsList(rawList) : [];
      const rawCfg =
        !isDirectArray && json?.config && typeof json.config === "object"
          ? (json.config as Partial<SocialProofSectionConfig>)
          : null;

      if (mapped.length > 0 || isDirectArray || Boolean(rawCfg)) {
        if (hasList) writeCache("hmoni_faqs", mapped);
        const mergedCfg: SocialProofSectionConfig = {
          ...readCachedSocialProofConfig(),
          ...(rawCfg || {}),
        };
        if (rawCfg) writeCache("hmoni_social_proof_config", mergedCfg);
        return {
          items: hasList ? mapped : readCachedFaqs(),
          config: mergedCfg,
        };
      }
    } catch {
      // Try next endpoint
    }
  }
  return {
    items: readCachedFaqs(),
    config: readCachedSocialProofConfig(),
  };
}

// -------------------------------------------------------------
// 8. SOCIAL LINKS
// -------------------------------------------------------------
const DEFAULT_SOCIALS: SocialLink[] = [
  { id: 1, platform: "Twitter", url: "https://twitter.com/hmoni", handle: "@hmoni" },
  { id: 2, platform: "LinkedIn", url: "https://linkedin.com/in/hmoni", handle: "H Moni" },
  { id: 3, platform: "GitHub", url: "https://github.com/hmoni75", handle: "@hmoni75" },
];

export async function getSocials(): Promise<SocialLink[]> {
  for (const url of buildEndpoints("socials", "socials")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.data || json.socials || json.items || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped: SocialLink[] = rawList
          .map((s: Record<string, unknown>, idx: number) => ({
            id: Number(s.id) || idx + 1,
            platform: String(s.platform || s.label || s.name || `Social ${idx + 1}`),
            url: String(s.url || s.href || s.link || "#"),
            handle: String(s.handle || s.username || ""),
          }))
          .filter((s) => Boolean(s.platform && s.url));
        if (mapped.length > 0) {
          writeCache("hmoni_socials", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_socials", DEFAULT_SOCIALS);
}

// -------------------------------------------------------------
// 9. EXPERIENCE / CAREER TIMELINE
// -------------------------------------------------------------
const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    period: "2022 — Present",
    role: "Lead Full-Stack Engineer & Product Designer",
    company: "H Moni Digital Studio",
    description: "Leading digital product design, web engineering, and client architecture.",
  },
  {
    id: 2,
    period: "2020 — 2022",
    role: "Senior UI/UX Specialist",
    company: "IT Incubation Center KUET",
    description: "Designed SaaS platforms, design systems, and mentored startup product teams.",
  },
];

export async function getExperience(): Promise<ExperienceItem[]> {
  for (const url of buildEndpoints("experiences", "experiences")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.data || json.experiences || json.items || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped: ExperienceItem[] = rawList.map(
          (e: Record<string, unknown>, idx: number) => ({
            id: Number(e.id) || idx + 1,
            period: String(
              e.period ||
                (e.start_date && e.end_date
                  ? `${e.start_date} — ${e.end_date}`
                  : e.duration || "2022 — Present"),
            ),
            role: String(e.role || e.position || e.title || `Role ${idx + 1}`),
            company: String(e.company || e.organization || ""),
            description: String(e.description || e.details || ""),
          }),
        );
        if (mapped.length > 0) {
          writeCache("hmoni_experience", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_experience", DEFAULT_EXPERIENCE);
}

// -------------------------------------------------------------
// 10. STATS & ODOMETER COUNTERS
// -------------------------------------------------------------
const DEFAULT_STATS: StatItem[] = [
  { id: 1, stat_key: "happy_clients", label: "Happy Global Clients", number_value: "120", suffix: "+" },
  { id: 2, stat_key: "completed_projects", label: "Completed Projects", number_value: "300", suffix: "+" },
  { id: 3, stat_key: "experience_years", label: "Years of Experience", number_value: "6", suffix: "+" },
  { id: 4, stat_key: "awards_won", label: "Design & Tech Recognition", number_value: "15", suffix: "+" },
];

export async function getStats(): Promise<StatItem[]> {
  for (const url of buildEndpoints("stats", "stats")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.data || json.stats || json.items || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped: StatItem[] = rawList
          .map((s: Record<string, unknown>, idx: number) => ({
            id: Number(s.id) || idx + 1,
            stat_key: String(s.stat_key || `stat_${idx + 1}`),
            label: String(s.label || ""),
            number_value: String(s.number_value ?? "0"),
            suffix: String(s.suffix ?? "+"),
          }))
          .filter((s) => Boolean(s.label));
        if (mapped.length > 0) {
          writeCache("hmoni_stats", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_stats", DEFAULT_STATS);
}

// -------------------------------------------------------------
// 11. TECH STACK & SKILLS
// -------------------------------------------------------------
const DEFAULT_TECH_STACK: TechStackItem[] = [
  { id: 1, name: "React & Next.js", category: "Frontend", icon_url: "/assets/imgs/icons/logo-1.svg", proficiency: "98" },
  { id: 2, name: "TypeScript", category: "Frontend", icon_url: "/assets/imgs/icons/logo-2.svg", proficiency: "96" },
  { id: 3, name: "Tailwind CSS", category: "Frontend", icon_url: "/assets/imgs/icons/logo-3.svg", proficiency: "98" },
  { id: 4, name: "Figma & Design Systems", category: "UI/UX Design", icon_url: "/assets/imgs/icons/logo-4.svg", proficiency: "99" },
  { id: 5, name: "Node.js & MySQL", category: "Backend", icon_url: "/assets/imgs/icons/logo-5.svg", proficiency: "94" },
  { id: 6, name: "Webflow & Framer", category: "No-Code", icon_url: "/assets/imgs/icons/logo-6.svg", proficiency: "95" },
];

export async function getTechStack(): Promise<TechStackItem[]> {
  for (const url of buildEndpoints("techstack", "techstack")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const rawList = Array.isArray(json)
        ? json
        : json.data || json.techstack || json.items || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped: TechStackItem[] = rawList
          .map((t: Record<string, unknown>, idx: number) => ({
            id: Number(t.id) || idx + 1,
            name: String(t.name || t.title || `Tech ${idx + 1}`),
            category: String(t.category || "Development"),
            icon_url: String(
              t.icon_url ||
                t.icon ||
                t.image_url ||
                `/assets/imgs/icons/logo-${(idx % 15) + 1}.svg`,
            ),
            proficiency: String(t.proficiency || t.level || "95"),
          }))
          .filter((t) => Boolean(t.name));
        if (mapped.length > 0) {
          writeCache("hmoni_techstack", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_techstack", DEFAULT_TECH_STACK);
}

// -------------------------------------------------------------
// 12. BLOGS & JOURNAL
// -------------------------------------------------------------
const DEFAULT_BLOGS: BlogItem[] = [
  {
    id: 1,
    title: "Designing Digital Experiences That Connect Brands and People",
    slug: "designing-digital-experiences-that-connect-brands-and-people",
    category: "design",
    tag: "UI / UX Design",
    excerpt:
      "How purposeful interface architecture, expressive typography, and clear user flows turn digital products into lasting brand assets.",
    content:
      "Visual trends can spark initial attention, but longevity comes from purpose-driven design. Experiences that stand the test of time prioritize clarity, usability, and intent over fleeting aesthetics.\n\nBy focusing on real user problems, natural micro-interactions, and modular design systems, digital products evolve cleanly as teams and audiences grow.",
    author: "H Moni",
    date: "December 2026",
    date_str: "December 2026",
    image: "/assets/imgs/pages/img-201.webp",
    img: "/assets/imgs/pages/img-201.webp",
    reading_time: 4,
  },
  {
    id: 2,
    title: "From Concept to Launch: Building Products That Truly Matter",
    slug: "from-concept-to-launch-building-products-that-truly-matter",
    category: "design",
    tag: "UI / UX Design",
    excerpt:
      "A practical look at bridging Figma design systems with high-performance React and Next.js engineering.",
    content:
      "Shipping a polished product requires tight alignment between design direction and engineering execution.\n\nEstablishing shared tokens, accessible primitives, and performance budgets from day one eliminates handoff friction and keeps every release crisp.",
    author: "H Moni",
    date: "December 2026",
    date_str: "December 2026",
    image: "/assets/imgs/pages/img-202.webp",
    img: "/assets/imgs/pages/img-202.webp",
    reading_time: 5,
  },
  {
    id: 3,
    title: "Creating Impactful Interfaces Through Thoughtful Design Systems",
    slug: "creating-impactful-interfaces-through-thoughtful-design-systems",
    category: "marketing",
    tag: "Digital Marketing",
    excerpt:
      "Why cohesive visual systems improve conversion velocity, brand recall, and cross-channel consistency.",
    content:
      "Every touchpoint—from landing pages to product onboarding—reinforces trust when visual hierarchy and messaging move in lockstep.\n\nModular UI architecture empowers teams to test, iterate, and launch campaigns without visual drift.",
    author: "H Moni",
    date: "December 2026",
    date_str: "December 2026",
    image: "/assets/imgs/pages/img-203.webp",
    img: "/assets/imgs/pages/img-203.webp",
    reading_time: 4,
  },
];

function normalizeBlogCategoryKey(rawTag?: string, rawCat?: string): string {
  const source = (rawTag || rawCat || "").trim().toLowerCase();
  if (!source) return "design";
  if (source === "design" || source === "ui / ux design" || source === "ui-ux-design") {
    return "design";
  }
  if (source === "photography") return "photography";
  if (source === "marketing" || source === "digital marketing" || source === "digital-marketing") {
    return "marketing";
  }
  return (
    source.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "design"
  );
}

export function readCachedBlogs(): BlogItem[] {
  return readCache("hmoni_blogs", DEFAULT_BLOGS);
}

export function findBlogInList(
  list: BlogItem[],
  slugOrId?: string | number | null,
): BlogItem | null {
  if (!Array.isArray(list) || list.length === 0) return null;
  if (
    slugOrId !== undefined &&
    slugOrId !== null &&
    String(slugOrId).trim() !== ""
  ) {
    const key = String(slugOrId).trim();
    const numKey = Number(key);
    const match = list.find(
      (b) =>
        b.slug.toLowerCase() === key.toLowerCase() ||
        (Number.isFinite(numKey) && b.id === numKey),
    );
    if (match) return match;
  }
  return list[0] || null;
}

export async function getBlogs(): Promise<BlogItem[]> {
  for (const url of buildEndpoints("blogs", "blogs")) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const json = await res.json();
      const isDirectArray = Array.isArray(json);
      const rawList = isDirectArray
        ? json
        : json.data || json.blogs || json.items || [];
      if (Array.isArray(rawList)) {
        const mapped: BlogItem[] = rawList
          .filter(
            (b: Record<string, unknown>) =>
              String(b?.status || "published").toLowerCase() !== "draft",
          )
          .map((b: Record<string, unknown>, idx: number) => {
            const rawTag = String(b.tag || "").trim();
            const rawCat = String(b.category || "").trim();
            const cat = normalizeBlogCategoryKey(rawTag, rawCat);
            const displayTag =
              rawTag ||
              (cat === "photography"
                ? "Photography"
                : cat === "marketing"
                  ? "Digital Marketing"
                  : rawCat && !["design", "photography", "marketing"].includes(rawCat.toLowerCase())
                    ? rawCat
                    : "UI / UX Design");
            const imgVal = String(
              b.img ||
                b.image ||
                b.thumbnail ||
                `/assets/imgs/pages/img-${201 + (idx % 4)}.webp`,
            );
            const dateVal = String(
              b.date_str || b.date || b.published_at || "",
            );
            const title = String(
              b.title || b.name || b.heading || `Blog ${idx + 1}`,
            );
            return {
              id: Number(b.id) || idx + 1,
              title,
              slug:
                String(b.slug || "") ||
                title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "") ||
                String(idx + 1),
              category: cat,
              tag: displayTag,
              excerpt: String(b.excerpt || b.summary || b.description || ""),
              content: String(b.content || b.body || ""),
              content_html: String(b.content_html || ""),
              reading_time: Number(b.reading_time) || 4,
              author: String(b.author || b.author_name || "H Moni"),
              date: dateVal,
              date_str: dateVal,
              image: imgVal,
              img: imgVal,
              meta_title: String(b.meta_title || title),
              meta_description: String(b.meta_description || b.excerpt || ""),
              og_image: String(b.og_image || imgVal),
            };
          });
        if (mapped.length > 0 || isDirectArray) {
          writeCache("hmoni_blogs", mapped);
          return mapped;
        }
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_blogs", DEFAULT_BLOGS);
}

export async function getBlogBySlugOrId(
  slugOrId?: string | number | null,
): Promise<{ post: BlogItem; all: BlogItem[] }> {
  const all = await getBlogs();
  const found = findBlogInList(all, slugOrId);
  return { post: found || DEFAULT_BLOGS[0], all };
}

// -------------------------------------------------------------
// 13. PUBLIC SUBMISSIONS: CONTACT INQUIRIES & NEWSLETTER
// -------------------------------------------------------------
export async function saveContact(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  location?: string;
}): Promise<boolean> {
  for (const url of buildEndpoints("contacts", "contacts")) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      if (res.ok) return true;
    } catch {
      // Try next endpoint
    }
  }
  return false;
}

export async function subscribeNewsletter(
  email: string,
  source = "blog-newsletter",
): Promise<{ ok: boolean; error?: string }> {
  const trimmed = email.trim();
  if (!trimmed || !trimmed.includes("@")) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  for (const url of buildEndpoints("newsletter", "newsletter")) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email: trimmed, source }),
      });
      if (res.ok) return { ok: true };
      const json = await res.json().catch(() => ({}));
      if (res.status >= 400 && res.status < 500 && json?.error) {
        return { ok: false, error: String(json.error) };
      }
    } catch {
      // Try next endpoint
    }
  }
  return { ok: false, error: "Unable to subscribe right now. Please try again later." };
}

// -------------------------------------------------------------
// 14. SITE SETTINGS & GLOBAL SEO METADATA
// -------------------------------------------------------------
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: "H Moni",
  tagline: "Creative Designer, Full-Stack Engineer & Digital Studio",
  contactEmail: "hello@hmoni.com",
  contactPhone: "+880 1700-000000",
  officeAddress: "IT Incubation & Training Center KUET, Khulna - 9203, Bangladesh",
  studioAddress: "H Moni Digital Studio, Khulna - 9203, Bangladesh",
  workingHours: "Mo - Sa (9am - 5pm)",
  metaTitle: "H Moni — Creative Designer, Full-Stack Engineer & Digital Studio",
  metaDescription:
    "H Moni — Official Portfolio & Creative Studio. Crafting high-performance digital experiences, UI/UX design, brand strategy, and modern web engineering.",
  metaKeywords:
    "H Moni, H Moni Portfolio, H Moni UI UX Designer, H Moni Full Stack Developer",
  ogImage: "https://hmoni.com/assets/imgs/template/logo/favicon.svg",
};

export async function getSiteSettings(): Promise<SiteSettings> {
  for (const url of buildEndpoints("settings", "settings")) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const json = await res.json();
      const obj = (json && typeof json === "object" && !Array.isArray(json)
        ? json.settings || json.data || json
        : null) as Record<string, string> | null;
      if (obj && Object.keys(obj).length > 0) {
        const merged: SiteSettings = {
          ...DEFAULT_SITE_SETTINGS,
          ...obj,
        };
        writeCache("hmoni_site_settings", merged);
        return merged;
      }
    } catch {
      // Try next endpoint
    }
  }
  return readCache("hmoni_site_settings", DEFAULT_SITE_SETTINGS);
}

// -------------------------------------------------------------
// 15. CV / RESUME DOWNLOAD
// -------------------------------------------------------------
export const MANAGE_CV_DOWNLOAD_ENDPOINTS = [
  ...(ENV_API_BASE ? [`${ENV_API_BASE}/cv/download`, `${ENV_API_BASE}/cv`] : []),
  "/api/manage-cv/download",
  "/api/manage-cv.php",
  "https://qa.hmoni.com/api/cv/download",
  "https://qa.hmoni.com/api/cv",
  "https://manage.hmoni.com/api/cv/download",
  "https://manage.hmoni.com/api/cv",
  "/assets/cv.pdf",
];

export async function downloadCv(): Promise<void> {
  for (const url of MANAGE_CV_DOWNLOAD_ENDPOINTS) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;

      const contentType = res.headers.get("content-type") || "";
      if (
        contentType.includes("application/pdf") ||
        contentType.includes("octet-stream")
      ) {
        const blob = await res.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = "H_Moni_CV.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10000);
        return;
      }

      if (contentType.includes("application/json")) {
        const json = await res.json();
        const fileUrl =
          json?.data?.file_url ||
          json?.data?.url ||
          json?.file_url ||
          json?.url;
        if (fileUrl) {
          window.open(getImgSrc(fileUrl, fileUrl), "_blank");
          return;
        }
      }
    } catch {
      // Try next endpoint
    }
  }

  const link = document.createElement("a");
  link.href = "/assets/cv.pdf";
  link.download = "H_Moni_CV.pdf";
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// -------------------------------------------------------------
// BACKWARD COMPATIBILITY READ ALIASES
// -------------------------------------------------------------
export const fetchHeroTilesApi = getHeroTiles;
export const fetchProjectsApi = getProjects;
export const fetchServicesApi = getServices;
export const fetchProcessApi = getProcessSteps;
export const fetchTestimonialsApi = getTestimonials;
export const fetchFaqsApi = getFaqs;
export const fetchSocialsApi = getSocials;
export const fetchExperienceApi = getExperience;
export const fetchStatsApi = getStats;
export const fetchTechStackApi = getTechStack;
export const fetchBlogsApi = getBlogs;
export const fetchSettingsApi = getSiteSettings;
