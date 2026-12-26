import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const cmsOrigin = (env.VITE_API_BASE_URL || "https://qa.hmoni.com/api")
    .replace(/\/api\/?$/, "")
    .replace(/\/$/, "");

  const proxyRoutes: Array<[string, string]> = [
    ["/api/manage-hero", "/api/hero"],
    ["/api/manage-projects", "/api/projects"],
    ["/api/manage-services", "/api/services"],
    ["/api/manage-pricing", "/api/pricing"],
    ["/api/manage-process", "/api/process"],
    ["/api/manage-faqs", "/api/faqs"],
    ["/api/manage-testimonials", "/api/testimonials"],
    ["/api/manage-experiences", "/api/experiences"],
    ["/api/manage-stats", "/api/stats"],
    ["/api/manage-techstack", "/api/techstack"],
    ["/api/manage-blogs", "/api/blogs"],
    ["/api/manage-socials", "/api/socials"],
    ["/api/manage-settings", "/api/settings"],
    ["/api/manage-contacts", "/api/contacts"],
    ["/api/manage-newsletter", "/api/newsletter"],
    ["/api/manage-cv", "/api/cv"],
  ];

  const proxy = Object.fromEntries(
    proxyRoutes.map(([from, to]) => [
      from,
      {
        target: cmsOrigin,
        changeOrigin: true,
        rewrite: (p: string) => p.replace(new RegExp(`^${from}`), to),
      },
    ]),
  );

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 5173,
      proxy,
    },
  };
});
