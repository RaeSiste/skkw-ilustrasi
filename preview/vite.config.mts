import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
/** Seluruh laman dalam satu fail HTML: npx vite build -c preview/vite.config.mts */
const root = path.resolve(import.meta.dirname), akar = path.join(root, ".."), out = path.join(akar, "preview-dist");
const satuFail = (): Plugin => ({
  name: "satu-fail", enforce: "post",
  closeBundle() {
    const dir = path.join(out, "assets"), page = path.join(out, "index.html");
    let html = fs.readFileSync(page, "utf8");
    for (const f of fs.readdirSync(dir)) {
      const code = fs.readFileSync(path.join(dir, f), "utf8");
      if (f.endsWith(".js")) html = html.replace(/<script type="module"[^>]*><\/script>/, "").replace("</body>", () => `<script type="module">${code.replace(/<\/script/g, "<\\/script")}</script></body>`);
      if (f.endsWith(".css")) html = html.replace(/<link rel="stylesheet"[^>]*>/, "").replace("</head>", () => `<style>${code}</style></head>`);
    }
    const peta = Object.fromEntries(["galeri"].flatMap((d) => fs.readdirSync(path.join(akar, "public", d)).map((f) => [`${d}/${f}`, `data:image/webp;base64,${fs.readFileSync(path.join(akar, "public", d, f)).toString("base64")}`])));
    html = html.replace("</title>", () => `</title><script>window.__GAMBAR=${JSON.stringify(peta)}</script>`);
    fs.writeFileSync(page, html); fs.rmSync(dir, { recursive: true });
  },
});
export default defineConfig({
  root, base: "./", plugins: [react(), tailwind(), satuFail()],
  resolve: { alias: [{ find: "next/link", replacement: path.join(root, "link.tsx") }, { find: "next/navigation", replacement: path.join(root, "laluan.ts") }, { find: "@", replacement: akar }] },
  build: { outDir: out, emptyOutDir: true, modulePreload: false, chunkSizeWarningLimit: 900, assetsInlineLimit: 1e7, cssCodeSplit: false, rollupOptions: { output: { inlineDynamicImports: true } } },
});
