import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { existsSync, readdirSync } from "node:fs";
export default defineConfig(({ mode }) => {
  const url = loadEnv(mode, process.cwd()).VITE_SITE_URL;
  const origin = url ? new URL(url).origin : "";
  const photo = [
    "/images/profile/italo-henrique.webp",
    "/images/profile/italo_henrique.jpeg",
  ].find((path) => existsSync("public" + path));
  const dir = "public/images/projects";
  const images = Object.fromEntries(
    readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => [
        d.name,
        readdirSync(dir + "/" + d.name)
          .filter((f) => /\.(avif|webp|png|jpe?g)$/i.test(f))
          .sort((a, b) => a.localeCompare(b, "pt", { numeric: true }))
          .map(
            (f) => "/images/projects/" + d.name + "/" + encodeURIComponent(f),
          ),
      ]),
  );
  return {
    define: {
      __images__: JSON.stringify(images),
      __photo__: JSON.stringify(photo ?? null),
      __cv__: existsSync("public/curriculo/Curriculo_Italo_Henrique.pdf"),
    },
    plugins: [
      react(),
      tailwind(),
      {
        name: "seo",
        transformIndexHtml(html) {
          return html
            .replaceAll("SITE_ORIGIN", origin)
            .replace(
              "</head>",
              origin
                ? '<link rel="canonical" href="' +
                    origin +
                    '/"><meta property="og:url" content="' +
                    origin +
                    '/"></head>'
                : "</head>",
            );
        },
        generateBundle() {
          if (origin)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                origin +
                "/</loc></url></urlset>",
            });
        },
      },
    ],
  };
});
