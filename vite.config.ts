import { defineConfig, type Plugin, type Connect } from "vite";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = __dirname;
const staticRoot = path.join(root, "public");

const PUBLIC_SUBPAGE_META = [
  {
    slug: "services",
    title: "Bike & Car Repair Services in Bangalore | Mr Red OSB",
    description:
      "General service, engine diagnostics, battery jumpstart, flat tyre, brakes & electricals for bikes and cars across Bangalore. Free doorstep inspection.",
    keywords:
      "doorstep bike service bangalore, doorstep car service bangalore, home car service bangalore, two wheeler mechanic at home bangalore, royal enfield doorstep service bangalore, obd-ii car diagnostics, periodic car maintenance, engine oil and filter change, brake pad replacement, car ac gas refill",
  },
  {
    slug: "electric-bike-service",
    title: "Electric Bike & Scooter Service Bangalore | Mr Red OSB",
    description:
      "EV repair for Ola Electric, Ather, TVS iQube, Bajaj Chetak & Hero Vida near HSR Layout. BLDC motor, controller & battery diagnostics at your doorstep.",
    keywords:
      "electric bike service bangalore, ola electric scooter repair bangalore, ather scooter service bangalore, tvs iqube service bangalore, bajaj chetak repair bangalore, hero vida service bangalore, bldc hub motor repair, lithium bms battery check, 12v auxiliary battery jumpstart, ev charger lock repair",
  },
  {
    slug: "emergency-roadside",
    title: "24/7 Emergency Roadside Assistance Bangalore | Mr Red OSB",
    description:
      "24/7 emergency roadside mechanic in Bangalore for dead battery jumpstart, flat tyre puncture & breakdown recovery near HSR Layout. 30-min arrival.",
    keywords:
      "24/7 roadside assistance bangalore, on spot breakdown mechanic bangalore, car battery jumpstart bangalore, flat tyre puncture repair bangalore, emergency vehicle recovery, basement car jumpstart bangalore, tubeless tyre puncture fix, clutch cable replacement, midnight mechanic bangalore",
  },
  {
    slug: "how-it-works",
    title: "How Doorstep Mechanic Service Works | Mr Red OSB",
    description:
      "Call or WhatsApp, a mechanic reaches you in about 30 minutes, inspects for free, and repairs only after your approval. Simple, transparent, 24/7.",
    keywords:
      "how doorstep mechanic works bangalore, free doorstep vehicle inspection, instant whatsapp repair estimate, zero towing doorstep repair, mobile workshop bangalore, doorstep bike service bangalore, doorstep car service bangalore",
  },
  {
    slug: "book-now",
    title: "Book Doorstep Bike or Car Service | Mr Red OSB",
    description:
      "Book a doorstep bike, car or EV service in Bangalore in under a minute. Free inspection, instant WhatsApp estimate, same-day slots available.",
    keywords:
      "book doorstep bike service bangalore, book doorstep car service bangalore, book mobile mechanic near hsr layout, same day doorstep service bangalore, instant whatsapp repair estimate, free doorstep vehicle inspection",
  },
  {
    slug: "reviews",
    title: "Rider & Driver Feedback | Mr Red OSB Service Bangalore",
    description:
      "Read what bike and car owners in Bangalore say about Mr Red OSB's doorstep repairs and 24/7 roadside assistance.",
    keywords:
      "mr red osb service reviews, doorstep mechanic bangalore reviews, 24/7 roadside assistance bangalore feedback, hsr layout mechanic reviews, bike and car doorstep repair ratings",
  },
  {
    slug: "faq",
    title: "Doorstep Mechanic FAQs Bangalore | Mr Red OSB",
    description:
      "Answers on response time, service areas, EV support, inspection, payment and emergency roadside help from Mr Red OSB Service in Bangalore.",
    keywords:
      "doorstep mechanic faq bangalore, mobile bike repair cost bangalore, ev scooter doorstep repair faq, free doorstep vehicle inspection, genuine oem spare parts, 24/7 roadside assistance bangalore",
  },
  {
    slug: "service-areas",
    title: "Mechanic Service Areas in South Bangalore | Mr Red OSB",
    description:
      "Doorstep mechanics across HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, Electronic City, Marathahalli, Whitefield, JP Nagar & Jayanagar.",
    keywords:
      "mechanic near hsr layout, bike repair sarjapur road, car mechanic koramangala, doorstep mechanic btm layout, roadside mechanic electronic city, bike service whitefield, car service marathahalli, mechanic bellandur jp nagar jayanagar",
  },
  {
    slug: "contact",
    title: "Contact Mr Red OSB | 24/7 Mechanic Near HSR Layout",
    description:
      "Call +91 98869 19869 or WhatsApp for 24/7 doorstep and roadside mechanic help near HSR Layout, Bangalore. Email mrredosbservice@gmail.com.",
    keywords:
      "contact mr red osb service, 24/7 mechanic helpline bangalore, mobile mechanic near hsr layout, whatsapp bike car mechanic bangalore, emergency breakdown dispatch bangalore",
  },
] as const;

const PUBLIC_SPA_ROUTES = new Set(PUBLIC_SUBPAGE_META.map((item) => "/" + item.slug));

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function reorderCustomAssets(html: string): string {
  const mrxCssRe = /<link\s+[^>]*href="\/assets\/mrx\.css[^"]*"[^>]*>\s*/i;
  const match = html.match(mrxCssRe);
  if (!match) return html;
  const withoutCss = html.replace(mrxCssRe, "");
  return withoutCss.replace("</head>", `  ${match[0].trim()}\n  </head>`);
}

function websiteRoutes(preview: boolean): Connect.NextHandleFunction {
  return (req, res, next) => {
    const url = new URL(req.url || "/", "http://localhost");
    const route = url.pathname.replace(/\/$/, "");
    let redirect = "";
    if (/^\/request-service(?:\.html)?$/.test(route)) redirect = "/portal/dashboard/book";
    if (/^\/(login|signup|reset-password|dashboard|admin)(\/|$)/.test(route)) redirect = "/portal" + route;
    if (redirect) {
      res.writeHead(302, { Location: redirect + url.search }).end();
      return;
    }
    if (route === "/portal" || /^\/portal\/(login|signup|reset-password|dashboard|admin)(\/|$)/.test(route)) {
      req.url = (preview ? "/portal/index.html" : "/src/portal.html") + url.search;
    } else if (route && /^\/[a-z0-9/-]+$/i.test(route)) {
      let matchedStatic = false;
      for (const suffix of [".html", "/index.html"]) {
        if (existsSync(path.join(staticRoot, route + suffix))) {
          req.url = route + suffix + url.search;
          matchedStatic = true;
          break;
        }
      }
      if (!matchedStatic && PUBLIC_SPA_ROUTES.has(route)) {
        req.url = (preview ? route + ".html" : "/index.html") + url.search;
      }
    }
    next();
  };
}

const website: Plugin = {
  name: "mr-red-website",
  enforce: "post",
  configureServer(server) { server.middlewares.use(websiteRoutes(false)); },
  configurePreviewServer(server) { server.middlewares.use(websiteRoutes(true)); },
  generateBundle: {
    order: "post",
    handler(_, bundle) {
      const portal = bundle["src/portal.html"];
      if (!portal || portal.type !== "asset") throw new Error("Missing portal entry");
      delete bundle["src/portal.html"];
      this.emitFile({ type: "asset", fileName: "portal/index.html", source: portal.source });

      const mainEntry = bundle["index.html"];
      if (!mainEntry || mainEntry.type !== "asset") throw new Error("Missing public index.html entry");
      const rawHtml =
        typeof mainEntry.source === "string"
          ? mainEntry.source
          : Buffer.from(mainEntry.source).toString("utf8");
      const baseHtml = reorderCustomAssets(rawHtml);
      mainEntry.source = baseHtml;

      for (const meta of PUBLIC_SUBPAGE_META) {
        const canonical = `https://www.mrredosbservice.com/${meta.slug}`;
        const pageHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="description" content="${escapeAttr(meta.description)}" />`
          )
          .replace(
            /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
            `<link rel="canonical" href="${canonical}" />`
          );
        this.emitFile({ type: "asset", fileName: `${meta.slug}.html`, source: pageHtml });
      }
    },
  },
};

export default defineConfig({
  plugins: [website],
  build: {
    rollupOptions: {
      input: {
        main: path.join(root, "index.html"),
        portal: path.join(root, "src/portal.html"),
      },
    },
  },
  resolve: { alias: { "@": path.join(root, "src") } },
  esbuild: { jsx: "automatic", jsxImportSource: "react" },
});
