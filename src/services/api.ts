// Centralized API Service for hmoni.com
// Connects public website (hmoni.com) to Editorial Admin Panel & CMS (https://qa.hmoni.com)

export const CMS_ADMIN_ORIGIN = (
  import.meta.env.VITE_CMS_ORIGIN || "https://qa.hmoni.com"
).replace(/\/$/, "");

const API_BASE_URL = "/api";

// Interfaces
export interface HeroTile {
  id: number;
  title: string;
  img: string;
  mod: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  location?: string;
  size?: string;
  service?: string;
  link?: string;
  demo_url?: string;
  img: string;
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
  outcome?: string;
  images?: string[];
}

export function isBrokenDataImage(img?: string): boolean {
  if (!img || !img.startsWith("data:image/")) return false;
  // MySQL TEXT columns truncate base64 data URIs at 65,535 bytes
  if (img.length >= 65500) return true;
  const commaIdx = img.indexOf(",");
  if (commaIdx === -1) return true;
  const payload = img.slice(commaIdx + 1).trim();
  if (payload.length < 160 || payload.length % 4 === 1) return true;
  return false;
}

export function ensureVisibleDataImage(
  el: HTMLImageElement,
  fallbackSrc: string,
): void {
  const currentSrc = el.getAttribute("src") || "";
  if (!currentSrc.startsWith("data:image/")) return;
  if (el.naturalWidth === 0 || el.naturalHeight === 0) {
    el.src = fallbackSrc;
    return;
  }
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(el, 0, 0, 16, 16);
    const { data } = ctx.getImageData(0, 0, 16, 16);
    let hasVisiblePixel = false;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 4) {
        hasVisiblePixel = true;
        break;
      }
    }
    if (!hasVisiblePixel) {
      el.src = fallbackSrc;
    }
  } catch {
    // Ignore canvas security errors for non-data URLs
  }
}

export function extractExternalDemoUrl(rawLink?: string): string {
  if (!rawLink) return "";
  const trimmed = rawLink.trim();
  if (!trimmed || trimmed === "#") return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (
    !trimmed.startsWith("/") &&
    /^(www\.|[a-z0-9-]+(\.[a-z0-9-]+)+)(\/.*)?$/i.test(trimmed)
  ) {
    return `https://${trimmed}`;
  }
  return "";
}

export function getImgSrc(
  img?: string,
  fallback = "/assets/imgs/pages/home-13/sec-3-img-1.webp",
): string {
  if (!img || isBrokenDataImage(img)) return fallback;
  if (
    img.startsWith("http://") ||
    img.startsWith("https://") ||
    img.startsWith("data:")
  ) {
    return img;
  }
  if (img.startsWith("/uploads/")) {
    return `${CMS_ADMIN_ORIGIN}${img}`;
  }
  if (img.startsWith("/")) {
    return img;
  }
  if (img.startsWith("uploads/") || img.startsWith("storage/")) {
    return `${CMS_ADMIN_ORIGIN}/${img}`;
  }
  if (img.startsWith("sec-4-process-") || img.startsWith("sec-1-tile-")) {
    return `/assets/imgs/pages/home-12/${img}`;
  }
  return `/assets/imgs/pages/home-13/${img}`;
}

export interface Service {
  id: number;
  num: string;
  title: string;
  desc: string;
  tags: string[];
  delay?: string;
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
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  stars: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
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
  button_text?: string;
  button_link?: string;
  features: string[];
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

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  author: string;
  date_str: string;
  img: string;
  excerpt: string;
  content: string;
}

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
  contactEmail?: string;
  officeAddress?: string;
  studioAddress?: string;
  workingHours?: string;
  metaTitle?: string;
  metaKeywords?: string;
  [key: string]: any;
}

function isLocalViteDev(): boolean {
  return (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  );
}

function filterEndpoints(endpoints: string[]): string[] {
  if (!isLocalViteDev()) return endpoints;
  // On Vite dev server, .php files are not executed and direct cross-origin manage.hmoni.com lacks CORS headers
  return endpoints.filter(
    (u) => !u.endsWith(".php") && !u.startsWith("https://manage.hmoni.com"),
  );
}

// Generic Fetch helper
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T | null> {
  if (isLocalViteDev() && endpoint.endsWith(".php")) {
    return null;
  }
  try {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const json = await res.json();
    return json.data !== undefined ? json.data : json;
  } catch {
    return null;
  }
}

// -------------------------------------------------------------
// 1. HERO CAROUSEL TILES
// -------------------------------------------------------------
const MANAGE_HERO_API_ENDPOINTS = [
  "/api/manage-hero", // Same-origin proxy (Vercel/Vite rewrite -> qa.hmoni.com)
  `${CMS_ADMIN_ORIGIN}/api/hero`, // Direct CORS-enabled Admin Panel API
  "/api/manage-hero.php",
];

const DEFAULT_HERO_TILES: HeroTile[] = [
  { id: 1, title: 'Brand Identity Showcase', img: 'sec-1-tile-1.webp', mod: 'brand-1' },
  { id: 2, title: 'Digital Product System', img: 'sec-1-tile-2.webp', mod: 'neutral-100' },
  { id: 3, title: 'Creative Editorial Layout', img: 'sec-1-tile-3.webp', mod: 'neutral-800' },
  { id: 4, title: 'UI/UX Design System', img: 'sec-1-tile-4.webp', mod: 'brand-2' },
  { id: 5, title: 'Interactive Brand Story', img: 'sec-1-tile-5.webp', mod: 'neutral-300' },
  { id: 6, title: 'Mobile Experience', img: 'sec-1-tile-6.webp', mod: 'brand-1' }
];

function sanitizeTileTitle(rawTitle: string | undefined, idx: number): string {
  const cleaned = (rawTitle || '').trim();
  if (!cleaned || /^test\s*\d*$/i.test(cleaned)) {
    return DEFAULT_HERO_TILES[idx % DEFAULT_HERO_TILES.length].title;
  }
  return cleaned;
}

export async function getHeroTiles(): Promise<HeroTile[]> {
  for (const url of filterEndpoints(MANAGE_HERO_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : (json.data || json.hero || json.tiles || json.slides || json.images || []);

        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedTiles: HeroTile[] = rawList.map((item: any, idx: number) => {
            if (typeof item === 'string') {
              return { id: idx + 1, title: sanitizeTileTitle(undefined, idx), img: item, mod: 'brand-1' };
            }
            return {
              id: item.id || idx + 1,
              title: sanitizeTileTitle(item.title || item.name, idx),
              img: item.img || item.image || item.url || item.src || item.image_url || item.path || '',
              mod: item.mod || item.style || 'brand-1',
            };
          }).filter((t: HeroTile) => !!t.img);

          if (mappedTiles.length > 0) {
            localStorage.setItem('hmoni_hero_tiles', JSON.stringify(mappedTiles));
            return mappedTiles;
          }
        }
      }
    } catch {
      // ignore CORS/network error and try next endpoint
    }
  }

  const remote = await fetchApi<HeroTile[]>('hero.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_hero_tiles', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_hero_tiles');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((t: HeroTile, i: number) => ({
          ...t,
          title: sanitizeTileTitle(t.title, i),
        }));
      }
    } catch {
      // fall back to defaults
    }
  }
  return DEFAULT_HERO_TILES;
}

export async function saveHeroTile(tile: Partial<HeroTile>): Promise<boolean> {
  const res = await fetchApi<any>('hero.php', {
    method: 'POST',
    body: JSON.stringify(tile),
  });
  return !!res;
}

export async function deleteHeroTile(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`hero.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

export async function resetHeroTiles(): Promise<boolean> {
  const res = await fetchApi<any>('hero.php', {
    method: 'POST',
    body: JSON.stringify({ action: 'reset' }),
  });
  return !!res;
}

// -------------------------------------------------------------
// 2. PROJECTS
// -------------------------------------------------------------
const MANAGE_PROJECTS_API_ENDPOINTS = [
  "/api/manage-projects",
  `${CMS_ADMIN_ORIGIN}/api/projects`,
  "/api/manage-projects.php",
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Noirform Brand Identity',
    category: 'UI / UX Design',
    location: 'London — 2025',
    size: 'Design System',
    service: 'Brand Direction & Product UI',
    link: '/portfolio-details-1?id=1',
    demo_url: '',
    img: '/assets/imgs/pages/img-11.webp',
    status: 'Published',
    featured: true,
    description: 'Comprehensive visual identity, editorial typography, and modular digital product design system.',
    tags: ['Brand Identity', 'Art Direction', 'UI/UX', 'Design System'],
    client: 'Noirform Studio',
    release_date: '2025',
    role: 'Lead Product Designer',
    duration: '6 Weeks',
    intro: 'Noirform is a modern editorial and fashion platform designed to bridge expressive brand storytelling with frictionless digital commerce.',
    challenge: 'Balancing bold editorial expression with clean conversion flows across desktop and mobile viewports.',
    solution: 'Built a token-driven component library, fluid typographic hierarchy, and responsive product showcase templates.',
    outcome: 'Elevated brand recall and delivered a unified digital system ready for rapid seasonal campaign launches.',
    images: ['/assets/imgs/pages/img-177.webp', '/assets/imgs/pages/img-176.webp', '/assets/imgs/pages/img-178.webp'],
  },
  {
    id: 2,
    title: 'Nebula Digital Platform',
    category: 'UI / UX Design',
    location: 'San Francisco — 2025',
    size: 'SaaS Web App',
    service: 'UI/UX & Full-Stack Build',
    link: '/portfolio-details-1?id=2',
    demo_url: '',
    img: '/assets/imgs/pages/img-12.webp',
    status: 'Published',
    featured: true,
    description: 'High-converting SaaS web application and interactive design system built with React and TypeScript.',
    tags: ['UI Design', 'UX Research', 'React', 'TypeScript'],
    client: 'Nebula Labs',
    release_date: '2025',
    role: 'UI/UX & Full-Stack Engineer',
    duration: '8 Weeks',
    intro: 'Nebula unifies analytics, team workflows, and customer touchpoints in a fast, accessible web interface.',
    challenge: 'Simplifying dense multi-step workflows without sacrificing power-user speed or visual polish.',
    solution: 'Crafted intuitive navigation patterns, keyboard-friendly workflows, and a fast React + TypeScript frontend.',
    outcome: 'Reduced onboarding friction and established a scalable UI architecture across all product modules.',
    images: ['/assets/imgs/pages/img-179.webp', '/assets/imgs/pages/img-180.webp', '/assets/imgs/pages/img-181.webp'],
  },
  {
    id: 3,
    title: 'Nexora Growth Experience',
    category: 'Digital Marketing',
    location: 'Global — 2024',
    size: 'Web Platform',
    service: 'Conversion Strategy & Web Dev',
    link: '/portfolio-details-1?id=3',
    demo_url: '',
    img: '/assets/imgs/pages/img-13.webp',
    status: 'Published',
    featured: true,
    description: 'Conversion-focused campaign landing architecture, motion storytelling, and performance engineering.',
    tags: ['Digital Strategy', 'Motion Design', 'SEO', 'Performance'],
    client: 'Nexora Collective',
    release_date: '2024',
    role: 'Creative Technologist',
    duration: '5 Weeks',
    intro: 'Nexora needed a high-velocity digital presence pairing expressive motion with sub-second page loads.',
    challenge: 'Delivering rich interactive storytelling while maintaining top Core Web Vitals and SEO structure.',
    solution: 'Combined lightweight GSAP scroll choreography, semantic HTML metadata, and optimized WebP imagery.',
    outcome: 'Achieved faster load performance and higher qualified inquiry conversions across global campaigns.',
    images: ['/assets/imgs/pages/img-182.webp', '/assets/imgs/pages/img-183.webp', '/assets/imgs/pages/img-184.webp'],
  }
];

const FALLBACK_PROJECT_COVERS = [
  '/assets/imgs/pages/img-11.webp',
  '/assets/imgs/pages/img-12.webp',
  '/assets/imgs/pages/img-13.webp',
  '/assets/imgs/pages/home-13/sec-3-img-1.webp',
];

function normalizeProjectRecord(p: any, idx: number): Project {
  const id = Number(p.id) || idx + 1;
  const fallbackCover = FALLBACK_PROJECT_COVERS[idx % FALLBACK_PROJECT_COVERS.length];
  const rawImg = p.img || p.image || p.url || p.src || p.image_url || p.path || '';
  const safeImg = isBrokenDataImage(rawImg) ? fallbackCover : (rawImg || fallbackCover);
  const demoUrl = extractExternalDemoUrl(p.demo_url || p.live_url || p.link);
  let parsedTags: string[] = [];
  if (Array.isArray(p.tags)) {
    parsedTags = p.tags;
  } else if (typeof p.tags_json === 'string' && p.tags_json) {
    try {
      parsedTags = JSON.parse(p.tags_json);
    } catch {
      parsedTags = [];
    }
  }
  let parsedImages: string[] = [];
  if (Array.isArray(p.images)) {
    parsedImages = p.images;
  } else if (typeof p.images_json === 'string' && p.images_json) {
    try {
      parsedImages = JSON.parse(p.images_json);
    } catch {
      parsedImages = [];
    }
  }

  return {
    id,
    title: p.title || `Project ${idx + 1}`,
    category: p.category || 'UI / UX Design',
    location: p.location || p.loc || '',
    size: p.size || '',
    service: p.service || '',
    link: `/portfolio-details-1?id=${id}`,
    demo_url: demoUrl,
    img: safeImg,
    status: p.status || 'Published',
    featured: p.featured !== undefined ? !!p.featured : true,
    description: p.description || p.desc || '',
    tags: parsedTags,
    client: p.client || p.client_name || '',
    release_date: p.release_date || p.year || p.date || '',
    role: p.role || p.service || p.category || '',
    duration: p.duration || '',
    intro: p.intro || p.description || p.desc || '',
    challenge: p.challenge || '',
    solution: p.solution || '',
    outcome: p.outcome || '',
    images: parsedImages.filter((im) => !!im && !isBrokenDataImage(im)),
  };
}

export async function getProjects(): Promise<Project[]> {
  for (const url of filterEndpoints(MANAGE_PROJECTS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : (json.data || json.projects || json.items || []);

        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedProjects: Project[] = rawList
            .map((p: any, idx: number) => normalizeProjectRecord(p, idx))
            .filter((p: Project) => !!p.title);

          if (mappedProjects.length > 0) {
            localStorage.setItem('hmoni_projects', JSON.stringify(mappedProjects));
            return mappedProjects;
          }
        }
      }
    } catch {
      // ignore and try next fallback endpoint
    }
  }

  const remote = await fetchApi<Project[]>('projects.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    const normalized = remote.map((p, idx) => normalizeProjectRecord(p, idx));
    localStorage.setItem('hmoni_projects', JSON.stringify(normalized));
    return normalized;
  }

  const local = localStorage.getItem('hmoni_projects');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p: any, idx: number) => normalizeProjectRecord(p, idx));
      }
    } catch {
      // ignore invalid cache
    }
  }
  return DEFAULT_PROJECTS;
}

export async function saveProject(project: Partial<Project>): Promise<boolean> {
  const res = await fetchApi<any>('projects.php', {
    method: 'POST',
    body: JSON.stringify(project),
  });
  return !!res;
}

export async function deleteProject(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`projects.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 3. SERVICES
// -------------------------------------------------------------
const MANAGE_SERVICES_API_ENDPOINTS = [
  "/api/manage-services",
  `${CMS_ADMIN_ORIGIN}/api/services`,
  "/api/manage-services.php",
];

const DEFAULT_SERVICES: Service[] = [
  { id: 1, num: '01', title: 'Brand Identity', desc: 'Logo systems, type pairings, color, and visual language that travels across every touchpoint.', tags: ['Logo', 'Type system', 'Guidelines'], delay: '0.05' },
  { id: 2, num: '02', title: 'Web Design', desc: 'Marketing sites, portfolios, and product pages designed in Figma and ready for development.', tags: ['Landing', 'Portfolio', 'Marketing'], delay: '0.1' },
  { id: 3, num: '03', title: 'Webflow & Framer', desc: 'Hand-built no-code sites with motion, CMS, and clean structure you can actually maintain.', tags: ['Framer', 'Webflow', 'CMS'], delay: '0.15' },
  { id: 4, num: '04', title: 'Product UI/UX', desc: 'Dashboards, onboarding flows, and product surfaces — clear, considered, ready for engineering.', tags: ['Dashboard', 'App UI', 'Flows'], delay: '0.2' },
  { id: 5, num: '05', title: 'Art Direction', desc: 'Visual systems, photography direction, and editorial layouts for brands that need a point of view.', tags: ['Editorial', 'Photography', 'Style'], delay: '0.25' },
  { id: 6, num: '06', title: 'Front-End Build', desc: 'Pixel-perfect React or Next.js builds, accessible by default and shipped with care.', tags: ['React', 'Next.js', 'TypeScript'], delay: '0.3' }
];

export async function getServices(): Promise<Service[]> {
  for (const url of filterEndpoints(MANAGE_SERVICES_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : (json.data || json.services || json.items || []);

        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedServices: Service[] = rawList.map((s: any, idx: number) => {
            const numVal = s.num || s.step_num || String(idx + 1).padStart(2, '0');
            const tagsArr = Array.isArray(s.tags)
              ? s.tags
              : (s.tags_json ? JSON.parse(s.tags_json) : (typeof s.tags === 'string' ? s.tags.split(',').map((t: string) => t.trim()) : []));
            return {
              id: s.id || idx + 1,
              num: numVal,
              title: s.title || s.name || `Service ${idx + 1}`,
              desc: s.desc || s.description || s.summary || '',
              tags: tagsArr.length > 0 ? tagsArr : ['Design', 'Development'],
              delay: s.delay || `${(0.05 * (idx + 1)).toFixed(2)}`,
            };
          }).filter((s: Service) => !!s.title);

          if (mappedServices.length > 0) {
            localStorage.setItem('hmoni_services', JSON.stringify(mappedServices));
            return mappedServices;
          }
        }
      }
    } catch {
      // ignore network/CORS error and try next endpoint
    }
  }

  const remote = await fetchApi<Service[]>('services.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_services', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_services');
  return local ? JSON.parse(local) : DEFAULT_SERVICES;
}

export async function saveService(service: Partial<Service>): Promise<boolean> {
  const res = await fetchApi<any>('services.php', {
    method: 'POST',
    body: JSON.stringify(service),
  });
  return !!res;
}

export async function deleteService(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`services.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 3.5. PRICING PLANS
// -------------------------------------------------------------
const MANAGE_PRICING_API_ENDPOINTS = [
  "/api/manage-pricing",
  `${CMS_ADMIN_ORIGIN}/api/pricing`,
  "/api/manage-pricing.php",
];

export function cleanPricingCopy(text: string): string {
  return text
    .replace(/\b1\s*Rivisions?\b/gi, '1 Revision')
    .replace(/(\d+|Unlimited)\s*Rivisions?\b/gi, '$1 Revisions')
    .replace(/Rivisions?\b/gi, 'Revisions')
    .replace(/\/\s*1\s*Pages?\b/gi, '/ 1 Page')
    .replace(/\/\s*([2-9]|\d{2,})\s*Pages?\b/gi, '/ $1 Pages');
}

function normalizePlanButtonLink(link?: string): string {
  if (!link || link === '#' || link === '#contact' || link.endsWith('#contact')) {
    return '/contact';
  }
  return link;
}

const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: 'Starter',
    title: 'Starter',
    plan_key: 'starter',
    price: '$1,200',
    billing_period: '/monthly',
    description: 'A solid digital foundation focused on clarity, usability, and performance essentials.',
    badge: '',
    is_popular: false,
    button_text: 'Get Started',
    button_link: '/contact',
    features: [
      'Digital strategy setup',
      'Digital audit & Insights',
      'Positioning & Messaging',
      'SEO & Technical setup',
      'Analytics tracking',
    ],
  },
  {
    id: 2,
    name: 'Growth',
    title: 'Growth',
    plan_key: 'growth',
    price: '$2,800',
    billing_period: '/monthly',
    description: 'A performance-driven plan to accelerate acquisition and conversion.',
    badge: 'MOST POPULAR',
    is_popular: true,
    button_text: 'Choose Growth',
    button_link: '/contact',
    features: [
      'Growth strategy',
      'Conversion optimization',
      'SEO & Content performance',
      'Campaign setup & Reporting',
      'Advanced analytics tracking',
    ],
  },
  {
    id: 3,
    name: 'Scale',
    title: 'Scale',
    plan_key: 'scale',
    price: '$3,600',
    billing_period: '/monthly',
    description: 'A long-term digital partnership for sustainable growth at scale.',
    badge: '',
    is_popular: false,
    button_text: 'Scale Your Business',
    button_link: '/contact',
    features: [
      'Full strategy & execution',
      'Dedicated success manager',
      'Advanced SEO & content',
      'Multi-channel campaigns',
      'Custom reporting & insights',
    ],
  },
];

export async function getPricingPlans(): Promise<PricingPlan[]> {
  for (const url of filterEndpoints(MANAGE_PRICING_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : json.data || json.plans || json.pricing || [];

        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedPlans: PricingPlan[] = rawList
            .map((p: any, idx: number) => {
              let featuresArr: string[] = [];
              if (Array.isArray(p.features)) {
                featuresArr = p.features;
              } else if (p.features_json) {
                try {
                  featuresArr = JSON.parse(p.features_json);
                } catch {
                  featuresArr = [];
                }
              } else if (typeof p.features === 'string') {
                featuresArr = p.features
                  .split('\n')
                  .map((f: string) => f.trim())
                  .filter(Boolean);
              }

              const isPop =
                p.is_popular === true ||
                p.is_popular === 1 ||
                (p.badge && p.badge.toLowerCase().includes('popular'));

              return {
                id: p.id || idx + 1,
                name: p.name || p.title || `Plan ${idx + 1}`,
                title: p.title || p.name || `Plan ${idx + 1}`,
                plan_key:
                  p.plan_key ||
                  p.key ||
                  (p.title || '').toLowerCase() ||
                  `plan-${idx + 1}`,
                price: cleanPricingCopy(p.price || `$${p.price_numeric || '1,200'}`),
                price_numeric: p.price_numeric || '',
                billing_period: cleanPricingCopy(p.billing_period || '/monthly'),
                description: cleanPricingCopy(p.description || p.desc || ''),
                badge: p.badge || (isPop ? 'MOST POPULAR' : ''),
                is_popular: isPop,
                button_text: p.button_text
                  ? p.button_text.replace(/[^\x20-\x7E]/g, '').trim()
                  : 'Get Started',
                button_link: normalizePlanButtonLink(p.button_link),
                features:
                  featuresArr.length > 0
                    ? featuresArr.map((f: string) => cleanPricingCopy(String(f)))
                    : ['Digital strategy setup', 'SEO & Technical setup'],
              };
            })
            .filter((p: PricingPlan) => !!p.title);

          if (mappedPlans.length > 0) {
            localStorage.setItem(
              'hmoni_pricing_plans',
              JSON.stringify(mappedPlans)
            );
            return mappedPlans;
          }
        }
      }
    } catch {
      // ignore network/CORS error and try next endpoint
    }
  }

  const remote = await fetchApi<PricingPlan[]>('pricing.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_pricing_plans', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_pricing_plans');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((plan: PricingPlan) => ({
          ...plan,
          title: cleanPricingCopy(plan.title || plan.name || ''),
          price: cleanPricingCopy(plan.price || ''),
          billing_period: cleanPricingCopy(plan.billing_period || '/monthly'),
          description: cleanPricingCopy(plan.description || ''),
          button_link: normalizePlanButtonLink(plan.button_link),
          features: Array.isArray(plan.features)
            ? plan.features.map((f) => cleanPricingCopy(String(f)))
            : [],
        }));
      }
    } catch {
      // ignore invalid cache
    }
  }
  return DEFAULT_PRICING_PLANS;
}

// -------------------------------------------------------------
// 4. PROCESS PHILOSOPHY
// -------------------------------------------------------------
const MANAGE_PROCESS_API_ENDPOINTS = [
  "/api/manage-process",
  `${CMS_ADMIN_ORIGIN}/api/process`,
  "/api/manage-process.php",
];

const MANAGE_FAQS_API_ENDPOINTS = [
  "/api/manage-faqs",
  `${CMS_ADMIN_ORIGIN}/api/faqs`,
  "/api/manage-faqs.php",
];

const MANAGE_TESTIMONIALS_API_ENDPOINTS = [
  "/api/manage-testimonials",
  `${CMS_ADMIN_ORIGIN}/api/testimonials`,
  "/api/manage-testimonials.php",
];

const MANAGE_EXPERIENCE_API_ENDPOINTS = [
  "/api/manage-experiences",
  `${CMS_ADMIN_ORIGIN}/api/experiences`,
  "/api/manage-experiences.php",
];

const MANAGE_TECHSTACK_API_ENDPOINTS = [
  "/api/manage-techstack",
  `${CMS_ADMIN_ORIGIN}/api/techstack`,
  "/api/manage-techstack.php",
];

const DEFAULT_PROCESS: ProcessStep[] = [
  { id: 1, step_num: '01', step_number: 1, title: 'Discovery & Alignment', desc: 'We start by uncovering the core business goals, target audience, and competitive edge.', tags: ['Strategy', 'Audit', 'Goals'], img: 'sec-4-process-10.png', delay: '0.05' },
  { id: 2, step_num: '02', step_number: 2, title: 'Architecture & UX', desc: 'Building wireframes, content hierarchy, and intuitive user journeys.', tags: ['Wireframe', 'UX Research', 'Flows'], img: 'sec-4-process-12.png', delay: '0.15' },
  { id: 3, step_num: '03', step_number: 3, title: 'Visual Direction & UI', desc: 'Crafting elevated UI components, micro-animations, and visual systems.', tags: ['Figma', 'Design System', 'Motion'], img: 'sec-4-process-11.png', delay: '0.25' },
  { id: 4, step_num: '04', step_number: 4, title: 'Production Build & Launch', desc: 'Developing clean React/Next.js code, performing QA tests, and shipping to live production.', tags: ['React', 'Testing', 'Vercel'], img: 'sec-4-process-10.png', delay: '0.35' }
];

export async function getProcessSteps(): Promise<ProcessStep[]> {
  for (const url of filterEndpoints(MANAGE_PROCESS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : json.data || json.process || json.steps || [];

        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedSteps: ProcessStep[] = rawList
            .map((p: any, idx: number) => {
              const numVal =
                p.step_number || p.step_num || String(idx + 1).padStart(2, '0');
              const defaultImgs = [
                '/assets/imgs/pages/home-12/sec-4-process-10.png',
                '/assets/imgs/pages/home-12/sec-4-process-12.png',
                '/assets/imgs/pages/home-12/sec-4-process-11.png',
              ];
              const imgVal =
                p.img || p.image || p.image_url || defaultImgs[idx % defaultImgs.length];

              return {
                id: p.id || idx + 1,
                step_num: String(numVal).padStart(2, '0'),
                step_number: numVal,
                title: p.title || p.name || `Step ${idx + 1}`,
                desc: p.desc || p.description || p.summary || '',
                description: p.description || p.desc || '',
                icon: p.icon || '',
                image_url: p.image_url || '',
                img: imgVal,
                tags: Array.isArray(p.tags) ? p.tags : [],
                delay: p.delay || `${(0.05 + idx * 0.1).toFixed(2)}`,
              };
            })
            .filter((p: ProcessStep) => !!p.title);

          if (mappedSteps.length > 0) {
            localStorage.setItem(
              'hmoni_process',
              JSON.stringify(mappedSteps)
            );
            return mappedSteps;
          }
        }
      }
    } catch {
      // ignore network/CORS error and try next endpoint
    }
  }

  const remote = await fetchApi<ProcessStep[]>('process.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_process', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_process');
  return local ? JSON.parse(local) : DEFAULT_PROCESS;
}

export async function saveProcessStep(step: Partial<ProcessStep>): Promise<boolean> {
  const res = await fetchApi<any>('process.php', {
    method: 'POST',
    body: JSON.stringify(step),
  });
  return !!res;
}

export async function deleteProcessStep(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`process.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 5. TESTIMONIALS
// -------------------------------------------------------------
const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: 1, author: 'Alexander Wright', role: 'Founder & CEO', company: 'Noirform Studio', content: 'H Moni delivered an exceptional digital platform and visual identity that elevated our entire brand presence and doubled online inquiries.', avatar: '/assets/imgs/template/avatar/avatar-10.webp', stars: 5 },
  { id: 2, author: 'Elena Rostova', role: 'VP of Product', company: 'Nebula Labs', content: 'The attention to typography, micro-interactions, and clean React architecture is world-class. Every sprint shipped on schedule.', avatar: '/assets/imgs/template/avatar/avatar-11.webp', stars: 5 },
  { id: 3, author: 'Marcus Vance', role: 'Head of Growth', company: 'Nexora Collective', content: 'From UX strategy to production engineering, H Moni transformed complex product workflows into an intuitive, high-converting experience.', avatar: '/assets/imgs/template/avatar/avatar-12.webp', stars: 5 },
  { id: 4, author: 'Hannah Lee', role: 'Creative Director', company: 'Studio Kinetic', content: 'A rare combination of engineering precision and artistic restraint. The design system scaled effortlessly across our entire product suite.', avatar: '/assets/imgs/template/avatar/avatar-8.webp', stars: 5 }
];

export async function getTestimonials(): Promise<Testimonial[]> {
  for (const url of filterEndpoints(MANAGE_TESTIMONIALS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.testimonials || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mapped: Testimonial[] = rawList.map((t: any, idx: number) => ({
            id: t.id || idx + 1,
            author: t.author || t.client_name || t.name || `Client ${idx + 1}`,
            role: t.role || t.position || t.designation || 'Client',
            company: t.company || t.client_title || '',
            content: t.content || t.comment || t.quote || t.description || '',
            avatar: isBrokenDataImage(t.avatar || t.image || t.avatar_url)
              ? `/assets/imgs/template/avatar/avatar-${10 + (idx % 5)}.webp`
              : (t.avatar || t.image || t.avatar_url || `/assets/imgs/template/avatar/avatar-${10 + (idx % 5)}.webp`),
            stars: Number(t.stars || t.rating || 5),
          })).filter((t: Testimonial) => !!t.content);

          if (mapped.length > 0) {
            localStorage.setItem('hmoni_testimonials', JSON.stringify(mapped));
            return mapped;
          }
        }
      }
    } catch {
      // try next endpoint
    }
  }

  const remote = await fetchApi<Testimonial[]>('testimonials.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_testimonials', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_testimonials');
  return local ? JSON.parse(local) : DEFAULT_TESTIMONIALS;
}

export async function saveTestimonial(t: Partial<Testimonial>): Promise<boolean> {
  const res = await fetchApi<any>('testimonials.php', {
    method: 'POST',
    body: JSON.stringify(t),
  });
  return !!res;
}

export async function deleteTestimonial(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`testimonials.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 6. FAQS
// -------------------------------------------------------------
const DEFAULT_FAQS: FaqItem[] = [
  { id: 1, question: 'How does your design and engineering process work?', answer: 'Every engagement moves through discovery, UX architecture, visual systems, and production engineering — with transparent weekly milestones.', category: 'Process' },
  { id: 2, question: 'How long does a typical project take?', answer: 'Focused landing pages and design sprints take 1–2 weeks, while full-stack web applications and comprehensive design systems take 3–6 weeks.', category: 'Timeline' },
  { id: 3, question: 'Do you work with early-stage startups or established brands?', answer: 'Both — I partner with founders launching 0-to-1 products as well as established teams modernizing their brand and web architecture.', category: 'Clients' },
  { id: 4, question: 'Can you handle custom full-stack or complex interactive builds?', answer: 'Yes — I specialize in bespoke React, TypeScript, and Next.js applications, custom API integrations, and refined motion design.', category: 'Engineering' }
];

export async function getFaqs(): Promise<FaqItem[]> {
  for (const url of filterEndpoints(MANAGE_FAQS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.faqs || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedFaqs: FaqItem[] = rawList
            .map((f: any, idx: number) => {
              return {
                id: f.id || idx + 1,
                question: f.question || f.q || `Question ${idx + 1}`,
                answer: f.answer || f.a || '',
                category: f.category || f.type || 'General',
              };
            })
            .filter((f: FaqItem) => !!f.question);
          if (mappedFaqs.length > 0) {
            localStorage.setItem('hmoni_faqs', JSON.stringify(mappedFaqs));
            return mappedFaqs;
          }
        }
      }
    } catch {
      // ignore and try next endpoint
    }
  }

  const remote = await fetchApi<FaqItem[]>('faqs.php');
  if (remote && Array.isArray(remote)) {
    localStorage.setItem('hmoni_faqs', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_faqs');
  return local ? JSON.parse(local) : DEFAULT_FAQS;
}

export async function saveFaq(faq: Partial<FaqItem>): Promise<boolean> {
  const res = await fetchApi<any>('faqs.php', {
    method: 'POST',
    body: JSON.stringify(faq),
  });
  return !!res;
}

export async function deleteFaq(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`faqs.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 7. SOCIAL LINKS
// -------------------------------------------------------------
const DEFAULT_SOCIALS: SocialLink[] = [
  { id: 1, platform: 'Twitter', url: 'https://twitter.com/hmoni', handle: '@hmoni' },
  { id: 2, platform: 'LinkedIn', url: 'https://linkedin.com/in/hmoni', handle: 'H Moni' },
  { id: 3, platform: 'GitHub', url: 'https://github.com/hmoni75', handle: '@hmoni75' }
];

const MANAGE_SOCIALS_API_ENDPOINTS = [
  "/api/manage-socials",
  `${CMS_ADMIN_ORIGIN}/api/socials`,
  "/api/manage-socials.php",
];

export async function getSocials(): Promise<SocialLink[]> {
  for (const url of filterEndpoints(MANAGE_SOCIALS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.socials || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mappedSocials: SocialLink[] = rawList.map((s: any, idx: number) => ({
            id: s.id || idx + 1,
            platform: s.platform || s.label || s.name || `Social ${idx + 1}`,
            url: s.url || s.href || s.link || '#',
            handle: s.handle || s.username || ''
          })).filter((s) => !!s.platform && !!s.url && s.url !== '#');
          if (mappedSocials.length > 0) {
            localStorage.setItem('hmoni_socials', JSON.stringify(mappedSocials));
            return mappedSocials;
          }
        }
      }
    } catch {
      // ignore error and continue
    }
  }
  const remote = await fetchApi<SocialLink[]>('socials.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_socials', JSON.stringify(remote));
    return remote;
  }
  const local = localStorage.getItem('hmoni_socials');
  return local ? JSON.parse(local) : DEFAULT_SOCIALS;
}

export async function saveSocial(social: Partial<SocialLink>): Promise<boolean> {
  const res = await fetchApi<any>('socials.php', {
    method: 'POST',
    body: JSON.stringify(social),
  });
  return !!res;
}

export async function deleteSocial(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`socials.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 8. EXPERIENCE / CAREER TIMELINE
// -------------------------------------------------------------
const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  { id: 1, period: '2022 — Present', role: 'Lead Full-Stack Engineer & Product Designer', company: 'H Moni Digital Studio', description: 'Leading bespoke UI/UX systems, full-stack React & TypeScript applications, and brand engineering for global clients.' },
  { id: 2, period: '2020 — 2022', role: 'Senior UI/UX & Frontend Specialist', company: 'IT Incubation Center KUET', description: 'Architected SaaS product interfaces, design systems, and responsive web platforms for high-growth tech startups.' },
  { id: 3, period: '2019 — 2020', role: 'Product Designer & Web Developer', company: 'Kinetic Interactive', description: 'Crafted interactive marketing websites, motion prototypes, and conversion-focused e-commerce experiences.' },
  { id: 4, period: '2018 — 2019', role: 'Frontend Web Engineer', company: 'PixelCraft Digital', description: 'Built accessible, high-performance frontend components and editorial web layouts for creative brands.' }
];

export async function getExperience(): Promise<ExperienceItem[]> {
  for (const url of filterEndpoints(MANAGE_EXPERIENCE_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.experiences || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mapped: ExperienceItem[] = rawList.map((e: any, idx: number) => ({
            id: e.id || idx + 1,
            period: e.period || (e.start_date && e.end_date ? `${e.start_date} — ${e.end_date}` : (e.duration || '2022 — Present')),
            role: e.role || e.position || e.title || `Role ${idx + 1}`,
            company: e.company || e.organization || '',
            description: e.description || e.details || '',
          }));

          if (mapped.length > 0) {
            localStorage.setItem('hmoni_experience', JSON.stringify(mapped));
            return mapped;
          }
        }
      }
    } catch {
      // try next endpoint
    }
  }

  const remote = await fetchApi<ExperienceItem[]>('experience.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_experience', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_experience');
  return local ? JSON.parse(local) : DEFAULT_EXPERIENCE;
}

export async function saveExperience(exp: Partial<ExperienceItem>): Promise<boolean> {
  const res = await fetchApi<any>('experience.php', {
    method: 'POST',
    body: JSON.stringify(exp),
  });
  return !!res;
}

export async function deleteExperience(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`experience.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 9. STATS / HAPPY CUSTOMERS
// -------------------------------------------------------------
const DEFAULT_STATS: StatItem[] = [
  { id: 1, stat_key: 'happy_clients', label: 'Happy Global Clients', number_value: '120', suffix: '+' },
  { id: 2, stat_key: 'completed_projects', label: 'Completed Projects', number_value: '300', suffix: '+' },
  { id: 3, stat_key: 'experience_years', label: 'Years of Experience', number_value: '6', suffix: '+' },
  { id: 4, stat_key: 'awards_won', label: 'Design & Tech Recognition', number_value: '15', suffix: '+' }
];

const MANAGE_STATS_API_ENDPOINTS = [
  "/api/manage-stats",
  `${CMS_ADMIN_ORIGIN}/api/stats`,
];

export async function getStats(): Promise<StatItem[]> {
  for (const url of filterEndpoints(MANAGE_STATS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json)
          ? json
          : json.data || json.stats || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          localStorage.setItem("hmoni_stats", JSON.stringify(rawList));
          return rawList;
        }
      }
    } catch {
      // try next endpoint
    }
  }
  const remote = await fetchApi<StatItem[]>("stats.php");
  if (remote && Array.isArray(remote)) {
    localStorage.setItem("hmoni_stats", JSON.stringify(remote));
    return remote;
  }
  const local = localStorage.getItem("hmoni_stats");
  return local ? JSON.parse(local) : DEFAULT_STATS;
}

export async function saveStat(stat: Partial<StatItem>): Promise<boolean> {
  const res = await fetchApi<any>('stats.php', {
    method: 'POST',
    body: JSON.stringify(stat),
  });
  return !!res;
}

export async function deleteStat(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`stats.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 10. TECH STACK & TOOLS
// -------------------------------------------------------------
const DEFAULT_TECH_STACK: TechStackItem[] = [
  { id: 1, name: 'React & Next.js', category: 'Development', icon_url: '/assets/imgs/icons/tech-react.svg', proficiency: 'Expert' },
  { id: 2, name: 'TypeScript', category: 'Development', icon_url: '/assets/imgs/icons/tech-ts.svg', proficiency: 'Expert' },
  { id: 3, name: 'Modern CSS & Motion', category: 'Styling', icon_url: '/assets/imgs/icons/tech-css.svg', proficiency: 'Expert' },
  { id: 4, name: 'Figma Systems', category: 'UI/UX Design', icon_url: '/assets/imgs/icons/tech-figma.svg', proficiency: 'Expert' }
];

export async function getTechStack(): Promise<TechStackItem[]> {
  for (const url of filterEndpoints(MANAGE_TECHSTACK_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.techstack || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mapped: TechStackItem[] = rawList.map((t: any, idx: number) => ({
            id: t.id || idx + 1,
            name: t.name || t.title || `Tech ${idx + 1}`,
            category: t.category || 'Development',
            icon_url: t.icon_url || t.icon || t.image_url || '/assets/imgs/icons/tech-react.svg',
            proficiency: t.proficiency || t.level || 'Expert',
          }));

          if (mapped.length > 0) {
            localStorage.setItem('hmoni_techstack', JSON.stringify(mapped));
            return mapped;
          }
        }
      }
    } catch {
      // try next endpoint
    }
  }

  const remote = await fetchApi<TechStackItem[]>('techstack.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    localStorage.setItem('hmoni_techstack', JSON.stringify(remote));
    return remote;
  }

  const local = localStorage.getItem('hmoni_techstack');
  return local ? JSON.parse(local) : DEFAULT_TECH_STACK;
}

export async function saveTechStack(tech: Partial<TechStackItem>): Promise<boolean> {
  const res = await fetchApi<any>('techstack.php', {
    method: 'POST',
    body: JSON.stringify(tech),
  });
  return !!res;
}

export async function deleteTechStack(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`techstack.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// -------------------------------------------------------------
// 12. MESSAGES & INQUIRIES
// -------------------------------------------------------------
export async function getMessages(): Promise<ContactMessage[]> {
  const remote = await fetchApi<ContactMessage[]>('messages.php');
  if (remote && Array.isArray(remote)) {
    localStorage.setItem('hmoni_messages', JSON.stringify(remote));
    return remote;
  }
  const local = localStorage.getItem('hmoni_messages');
  return local ? JSON.parse(local) : [];
}

export async function saveMessage(msg: Partial<ContactMessage>): Promise<boolean> {
  const res = await fetchApi<any>('messages.php', {
    method: 'POST',
    body: JSON.stringify(msg),
  });
  return !!res;
}

export async function deleteMessage(id: number): Promise<boolean> {
  const res = await fetchApi<any>(`messages.php?id=${id}`, { method: 'DELETE' });
  return !!res;
}

// Save contact form data to qa.hmoni.com/api/contacts
const MANAGE_CONTACTS_API_ENDPOINTS = [
  "/api/manage-contacts", // Same-origin proxy (Vite/Vercel rewrite -> qa.hmoni.com)
  `${CMS_ADMIN_ORIGIN}/api/contacts`, // Direct CORS-enabled Admin Panel API
  "/api/manage-contacts.php",
];

export async function saveContact(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  location?: string;
}): Promise<boolean> {
  for (const url of filterEndpoints(MANAGE_CONTACTS_API_ENDPOINTS)) {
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
      // ignore and try next endpoint
    }
  }
  return false;
}

const MANAGE_NEWSLETTER_API_ENDPOINTS = [
  "/api/manage-newsletter",
  `${CMS_ADMIN_ORIGIN}/api/newsletter`,
];

export async function subscribeNewsletter(
  email: string,
  source = "website",
): Promise<boolean> {
  for (const url of filterEndpoints(MANAGE_NEWSLETTER_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, source }),
      });
      if (res.ok) return true;
    } catch {
      // try next endpoint
    }
  }
  return false;
}

// -------------------------------------------------------------
// 13. SITE SETTINGS & METADATA
// -------------------------------------------------------------
const MANAGE_SETTINGS_API_ENDPOINTS = [
  "/api/manage-settings",
  `${CMS_ADMIN_ORIGIN}/api/settings`,
];

export async function getSiteSettings(): Promise<SiteSettings> {
  for (const url of filterEndpoints(MANAGE_SETTINGS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (res.ok) {
        const json = await res.json();
        const data = json?.settings || json?.data || json;
        if (data && typeof data === "object" && !Array.isArray(data)) {
          localStorage.setItem("hmoni_site_settings", JSON.stringify(data));
          return data;
        }
      }
    } catch {
      // try next endpoint
    }
  }
  const remote = await fetchApi<SiteSettings>("settings.php");
  if (remote && typeof remote === "object") {
    localStorage.setItem("hmoni_site_settings", JSON.stringify(remote));
    return remote;
  }
  const local = localStorage.getItem("hmoni_site_settings");
  return local
    ? JSON.parse(local)
    : {
        brandName: "H Moni",
        contactEmail: "hello@hmoni.com",
        officeAddress:
          "IT Incubation & Training Center KUET, Khulna - 9203, Bangladesh",
        studioAddress: "H Moni Digital Studio, Khulna - 9203, Bangladesh",
        workingHours: "Sat - Thu (9am - 5pm)",
        metaTitle:
          "H Moni — Creative Designer, Full-Stack Engineer & Digital Studio",
        metaKeywords:
          "H Moni, H Moni Portfolio, H Moni UI UX Designer, H Moni Full Stack Developer",
      };
}

export async function saveSiteSettings(settings: SiteSettings): Promise<boolean> {
  const res = await fetchApi<any>('settings.php', {
    method: 'POST',
    body: JSON.stringify(settings),
  });
  return !!res;
}

// -------------------------------------------------------------
// BACKWARD COMPATIBILITY ALIASES
// -------------------------------------------------------------
export const fetchHeroTilesApi = getHeroTiles;
export const saveHeroTileApi = saveHeroTile;
export const deleteHeroTileApi = deleteHeroTile;
export const resetHeroTilesApi = resetHeroTiles;

export const fetchProjectsApi = getProjects;
export const createProjectApi = saveProject;
export const deleteProjectApi = deleteProject;

export const fetchServicesApi = getServices;
export const createServiceApi = saveService;
export const deleteServiceApi = deleteService;

export const fetchProcessApi = getProcessSteps;
export const createProcessApi = saveProcessStep;
export const deleteProcessApi = deleteProcessStep;

export const fetchTestimonialsApi = getTestimonials;
export const createTestimonialApi = saveTestimonial;
export const deleteTestimonialApi = deleteTestimonial;

export const fetchFaqsApi = getFaqs;
export const createFaqApi = saveFaq;
export const deleteFaqApi = deleteFaq;

export const fetchSocialsApi = getSocials;
export const createSocialApi = saveSocial;
export const deleteSocialApi = deleteSocial;

export const fetchExperienceApi = getExperience;
export const createExperienceApi = saveExperience;
export const deleteExperienceApi = deleteExperience;

export const fetchStatsApi = getStats;
export const createStatApi = saveStat;
export const deleteStatApi = deleteStat;

export const fetchTechStackApi = getTechStack;
export const createTechStackApi = saveTechStack;
export const deleteTechStackApi = deleteTechStack;

export const fetchMessagesApi = getMessages;
export const deleteMessageApi = deleteMessage;

export const fetchSettingsApi = getSiteSettings;
export const updateSettingsApi = saveSiteSettings;

// -------------------------------------------------------------
// IMAGE UPLOAD HELPER
// -------------------------------------------------------------
export async function uploadImage(file: File): Promise<string | null> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, {
      method: 'POST',
      body: formData,
    });
    const json = await res.json();
    if (json.status === 'success' && json.url) {
      return json.url;
    }
  } catch (err) {
    console.warn('Image upload failed:', err);
  }
  return null;
}

// -------------------------------------------------------------
// 11. BLOGS
// -------------------------------------------------------------
export interface BlogItem {
  id: number;
  title: string;
  slug: string;
  category: "design" | "photography" | "marketing";
  tag: string;
  excerpt: string;
  content: string;
  content_html?: string;
  author: string;
  date: string;
  image: string;
}

export const DEFAULT_BLOGS: BlogItem[] = [
  {
    id: 1,
    title: 'Designing Digital Experiences That Connect Brands and People',
    slug: 'designing-digital-experiences-that-connect',
    category: 'design',
    tag: 'UI / UX Design',
    excerpt: 'In a fast-moving digital landscape, enduring digital products prioritize clarity, usability, and authentic brand narrative over fleeting visual trends.',
    content: 'Visual trends spark initial attention, but product longevity comes from purpose-driven design. Digital experiences that stand the test of time prioritize clarity, usability, and strategic intent.\n\nBy rooting interaction patterns in real user workflows and pairing expressive typography with modular design tokens, brands create interfaces that feel intuitive on day one and scale cleanly as new features ship.\n\nCohesive alignment between brand identity, UX research, and frontend engineering turns every touchpoint into a memorable, trustworthy experience.',
    author: 'H Moni',
    date: 'July 3, 2026',
    image: '/assets/imgs/pages/img-201.webp',
  },
  {
    id: 2,
    title: 'From Concept to Launch: Building Products That Truly Matter',
    slug: 'from-concept-to-launch-building-products',
    category: 'design',
    tag: 'UI / UX Design',
    excerpt: 'How structured discovery sprints, interactive prototyping, and clean React architecture turn ambitious product ideas into resilient production apps.',
    content: 'Shipping a digital product from zero to one requires disciplined prioritization. Before opening an editor, aligning on user pain points, core flows, and measurable outcomes prevents weeks of rework.\n\nRapid Figma prototypes validate information architecture early, while component-driven React and TypeScript development ensures visual fidelity survives all the way into production.\n\nWhen design and engineering operate as a single continuous craft, teams launch faster with fewer compromises.',
    author: 'H Moni',
    date: 'July 8, 2026',
    image: '/assets/imgs/pages/img-202.webp',
  },
  {
    id: 3,
    title: 'Creating Impactful Interfaces Through Thoughtful Design Systems',
    slug: 'creating-impactful-interfaces-design-systems',
    category: 'marketing',
    tag: 'Digital Marketing',
    excerpt: 'Why token-driven typography, spacing scales, and reusable UI primitives accelerate campaign velocity and sharpen brand consistency.',
    content: 'A great design system is never a rigid constraint—it is a multiplier for creative velocity. When color tokens, typographic scales, and interactive states are codified once, every new landing page or product module inherits polish automatically.\n\nMarketing and product teams gain the freedom to test bold campaign narratives while preserving unmistakable brand recognition and accessibility across every screen size.',
    author: 'H Moni',
    date: 'July 12, 2026',
    image: '/assets/imgs/pages/img-203.webp',
  },
  {
    id: 4,
    title: 'Why Strong Visual Identity Is the Foundation of Modern Brands',
    slug: 'why-strong-visual-identity-is-the-foundation',
    category: 'photography',
    tag: 'Photography',
    excerpt: 'Art direction, editorial imagery, and cohesive visual language shape perception within milliseconds of a visitor landing on your site.',
    content: 'Before a visitor reads a single headline, visual direction communicates credibility and positioning. Cohesive art direction—spanning photography lighting, contrast, negative space, and motion timing—establishes emotional resonance immediately.\n\nPairing authentic visual storytelling with fast, responsive web engineering ensures aesthetic craft enhances performance rather than slowing it down.',
    author: 'H Moni',
    date: 'July 17, 2026',
    image: '/assets/imgs/pages/img-204.webp',
  },
  {
    id: 5,
    title: 'Designing With Purpose: Turning Strategy Into Meaningful Experiences',
    slug: 'designing-with-purpose-turning-strategy',
    category: 'photography',
    tag: 'Photography',
    excerpt: 'Bridging brand strategy, editorial direction, and interactive storytelling so every visual element earns its place on screen.',
    content: 'Intentional design strips away decorative noise until only what serves the user remains. Every layout grid, image crop, and micro-interaction should guide attention toward clarity and action.\n\nWhen visual direction is anchored in business strategy, creative execution becomes measurable—lifting engagement, comprehension, and conversion simultaneously.',
    author: 'H Moni',
    date: 'July 21, 2026',
    image: '/assets/imgs/pages/img-193.webp',
  },
  {
    id: 6,
    title: 'The Role of Design in Building Trust in Digital Products',
    slug: 'the-role-of-design-in-building-trust',
    category: 'design',
    tag: 'UI / UX Design',
    excerpt: 'Micro-details—predictable states, accessible contrast, honest feedback, and sub-second responsiveness—quietly compound user confidence.',
    content: 'Trust online is earned in the details users barely notice when done right: crisp focus states, readable contrast in both dark and light themes, clear form feedback, and zero broken interactions.\n\nInvesting in accessibility, semantic structure, and performance signals care and reliability, turning first-time visitors into long-term clients.',
    author: 'H Moni',
    date: 'July 25, 2026',
    image: '/assets/imgs/pages/img-194.webp',
  },
  {
    id: 7,
    title: 'How Thoughtful UX Shapes Long-Term Brand Loyalty',
    slug: 'how-thoughtful-ux-shapes-brand-loyalty',
    category: 'marketing',
    tag: 'Digital Marketing',
    excerpt: 'Acquisition brings visitors once, effortless user experience brings them back—aligning conversion funnels with genuine user value.',
    content: 'High-performing digital funnels respect the user’s time. Clear value propositions, transparent pricing structures, and frictionless inquiry journeys outperform aggressive popups every time.\n\nWhen UX reduces cognitive load at every step, customer satisfaction and referral momentum grow organically.',
    author: 'H Moni',
    date: 'August 2, 2026',
    image: '/assets/imgs/pages/img-195.webp',
  },
  {
    id: 8,
    title: 'Building Scalable Design Systems for Growing Product Teams',
    slug: 'building-scalable-design-systems',
    category: 'photography',
    tag: 'Photography',
    excerpt: 'Structuring Figma libraries, visual assets, and frontend components so growing teams ship cohesive experiences without bottlenecks.',
    content: 'As product surfaces expand, ad-hoc styling quickly fractures user experience. Establishing shared naming conventions between Figma components and TypeScript props eliminates handoff ambiguity.\n\nWith documented patterns for cards, typography, and responsive breakpoints, teams iterate confidently while keeping visual quality uniformly high.',
    author: 'H Moni',
    date: 'August 9, 2026',
    image: '/assets/imgs/pages/img-197.webp',
  },
];

const MANAGE_BLOGS_API_ENDPOINTS = [
  "/api/manage-blogs", // Same-origin proxy (Vite/Vercel rewrite -> qa.hmoni.com)
  `${CMS_ADMIN_ORIGIN}/api/blogs`, // Direct CORS-enabled Admin Panel API
  "/api/manage-blogs.php",
];

function inferBlogCategory(rawCat?: string): 'design' | 'photography' | 'marketing' {
  const lower = (rawCat || '').toLowerCase();
  if (lower.includes('photo') || lower.includes('visual') || lower.includes('art')) return 'photography';
  if (lower.includes('market') || lower.includes('growth') || lower.includes('seo')) return 'marketing';
  return 'design';
}

function categoryToTag(cat: 'design' | 'photography' | 'marketing', rawCat?: string): string {
  if (rawCat && rawCat.trim()) return rawCat.trim();
  if (cat === 'photography') return 'Photography';
  if (cat === 'marketing') return 'Digital Marketing';
  return 'UI / UX Design';
}

function normalizeBlogRecord(b: any, idx: number): BlogItem {
  const fallback = DEFAULT_BLOGS[idx % DEFAULT_BLOGS.length];
  const cat = inferBlogCategory(b.category || b.tag || fallback.category);
  const title = b.title || b.name || b.heading || fallback.title;
  const slug =
    b.slug ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') ||
    `${b.id || idx + 1}`;
  const rawImg = b.image || b.img || b.thumbnail || '';
  return {
    id: Number(b.id) || idx + 1,
    title,
    slug,
    category: cat,
    tag: categoryToTag(cat, b.tag || b.category),
    excerpt: b.excerpt || b.summary || b.description || fallback.excerpt,
    content: b.content || b.body || fallback.content,
    content_html: typeof b.content_html === "string" ? b.content_html : "",
    author: b.author || b.author_name || 'H Moni',
    date: b.date || b.date_str || b.published_at || fallback.date,
    image: !rawImg || isBrokenDataImage(rawImg) ? fallback.image : getImgSrc(rawImg, fallback.image),
  };
}

export async function getBlogs(): Promise<BlogItem[]> {
  for (const url of filterEndpoints(MANAGE_BLOGS_API_ENDPOINTS)) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : json.data || json.blogs || json.items || [];
        if (Array.isArray(rawList) && rawList.length > 0) {
          const mapped: BlogItem[] = rawList.map((b: any, idx: number) => normalizeBlogRecord(b, idx));
          localStorage.setItem('hmoni_blogs', JSON.stringify(mapped));
          return mapped;
        }
      }
    } catch {
      // ignore and try next endpoint
    }
  }
  const remote = await fetchApi<BlogItem[]>('blogs.php');
  if (remote && Array.isArray(remote) && remote.length > 0) {
    const mapped = remote.map((b, idx) => normalizeBlogRecord(b, idx));
    localStorage.setItem('hmoni_blogs', JSON.stringify(mapped));
    return mapped;
  }
  const local = localStorage.getItem('hmoni_blogs');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((b: any, idx: number) => normalizeBlogRecord(b, idx));
      }
    } catch {
      // ignore invalid cache
    }
  }
  return DEFAULT_BLOGS;
}

// Blog backward compatibility alias
export const fetchBlogsApi = getBlogs;

// -------------------------------------------------------------
// 14. CV DOWNLOAD
// -------------------------------------------------------------
export interface CvMetadata {
  id?: number;
  filename?: string;
  file_size?: number;
  title?: string;
}

export const MANAGE_CV_DOWNLOAD_ENDPOINTS = [
  "/api/manage-cv/download",
  `${CMS_ADMIN_ORIGIN}/api/cv/download`,
  `${CMS_ADMIN_ORIGIN}/api/cv`,
  "/api/manage-cv.php",
  "/assets/cv.pdf",
];

export async function downloadCv(): Promise<void> {
  // First try fetching the file blob through the endpoint hierarchy
  for (const url of MANAGE_CV_DOWNLOAD_ENDPOINTS) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;

      const contentType = res.headers.get('content-type') || '';

      // If the endpoint directly returns the PDF
      if (contentType.includes('application/pdf') || contentType.includes('octet-stream')) {
        const blob = await res.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = 'H_Moni_CV.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10000);
        return;
      }

      // If the endpoint returns JSON metadata containing a download URL
      if (contentType.includes('application/json')) {
        const json = await res.json();
        const fileUrl =
          json?.cv?.file_url || json?.data?.url || json?.url || json?.data?.file_url;
        if (fileUrl) {
          const resolvedUrl = fileUrl.startsWith("/")
            ? `${CMS_ADMIN_ORIGIN}${fileUrl}`
            : fileUrl;
          window.open(resolvedUrl, '_blank');
          return;
        }
      }
    } catch {
      // try next endpoint
    }
  }

  // Fallback: direct browser navigation to download URL
  const link = document.createElement('a');
  link.href = `${CMS_ADMIN_ORIGIN}/api/cv/download`;
  link.download = 'H_Moni_CV.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
