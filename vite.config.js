import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Social previews (WhatsApp etc.) need ABSOLUTE urls for og:image.
// Uses SITE_URL if set, otherwise Vercel's production/deployment URL.
function siteUrl() {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    "http://localhost:5173";
  return raw.replace(/\/$/, "");
}

const injectSiteUrl = () => ({
  name: "inject-site-url",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl()),
});

export default defineConfig({ plugins: [react(), injectSiteUrl()] });
