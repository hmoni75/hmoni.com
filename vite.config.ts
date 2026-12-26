import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

const ADMIN_CMS_ORIGIN = process.env.VITE_CMS_ORIGIN || "https://qa.hmoni.com";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api/manage-hero": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-hero/, "/api/hero"),
      },
      "/api/manage-projects": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-projects/, "/api/projects"),
      },
      "/api/manage-services": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-services/, "/api/services"),
      },
      "/api/manage-pricing": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-pricing/, "/api/pricing"),
      },
      "/api/manage-process": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-process/, "/api/process"),
      },
      "/api/manage-faqs": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-faqs/, "/api/faqs"),
      },
      "/api/manage-testimonials": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) =>
          p.replace(/^\/api\/manage-testimonials/, "/api/testimonials"),
      },
      "/api/manage-experiences": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) =>
          p.replace(/^\/api\/manage-experiences/, "/api/experiences"),
      },
      "/api/manage-techstack": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) =>
          p.replace(/^\/api\/manage-techstack/, "/api/techstack"),
      },
      "/api/manage-stats": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-stats/, "/api/stats"),
      },
      "/api/manage-blogs": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-blogs/, "/api/blogs"),
      },
      "/api/manage-socials": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-socials/, "/api/socials"),
      },
      "/api/manage-settings": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-settings/, "/api/settings"),
      },
      "/api/manage-contacts": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-contacts/, "/api/contacts"),
      },
      "/api/manage-newsletter": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) =>
          p.replace(/^\/api\/manage-newsletter/, "/api/newsletter"),
      },
      "/api/manage-cv": {
        target: ADMIN_CMS_ORIGIN,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/manage-cv/, "/api/cv"),
      },
    },
  },
});
