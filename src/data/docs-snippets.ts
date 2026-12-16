const p = (name: string) => ["@zaakiyjs", name].join("/");

export const DOC_NPM_INSTALL_SNIPPET = `# 1. Scaffold a new ZaakiyJS app with the CLI (Minimal | Standard | Enterprise)
npm view ${p("cli")}@0.1.0-beta.0 version
npx ${p("cli")}@0.1.0-beta.0 start --project my-app
cd my-app
npm install
npm run dev

# Or install core packages into an existing TypeScript + Vite project
npm install --save-exact ${p("core")}@0.1.0-beta.0 ${p("signals")}@0.1.0-beta.0 ${p("dom")}@0.1.0-beta.0 ${p("motion")}@0.1.0-beta.0
npm install -D --save-exact ${p("vite-plugin")}@0.1.0-beta.0 ${p("styles")}@0.1.0-beta.0 ${p("compiler")}@0.1.0-beta.0 typescript@5.9.3 vite@6.4.5`;

export const DOC_WORKSPACE_SNIPPET = `# Workspace / pre-release source checkout (Node 22, pnpm 10.20.0)
pnpm install --frozen-lockfile
pnpm build

# Preview and scaffold a new application from local source
node packages/cli/dist/bin.js start --project my-app --template minimal --workspace --path apps --dry-run
node packages/cli/dist/bin.js start --project my-app --template minimal --workspace --path apps
pnpm install --no-frozen-lockfile
pnpm --dir apps/my-app typecheck
pnpm --dir apps/my-app build`;

export const DOC_CLI_GEN_SNIPPET = "# Run inside a scaffolded project; preview writes first.\nzaakiy g component UserCard --dry-run\nzaakiy g feature users --architecture mvvm\nzaakiy g page Products\nzaakiy g layout StoreLayout\nzaakiy g viewmodel Product\nzaakiy g model Product\nzaakiy g store Cart\nzaakiy g resource Products\nzaakiy g task SaveProduct\nzaakiy g route Orders\nzaakiy g guard AccountAccess\nzaakiy g interceptor Trace\nzaakiy g proxy Catalog\nzaakiy doctor\nzaakiy analyze bundle";

export const DOC_TSCONFIG_VITE_SNIPPET = `// vite.config.ts
import { defineConfig } from "vite";
import { zaakiyPlugin } from "${p("vite-plugin")}";

export default defineConfig({
  plugins: [zaakiyPlugin()]
});

// tsconfig.json (required compiler options)
{
  "compilerOptions": {
    "strict": true,
    "jsx": "preserve",
    "jsxImportSource": "${p("core")}",
    "moduleResolution": "Bundler",
    "verbatimModuleSyntax": true
  }
}`;

export const DOC_SIGNALS_SNIPPET = `import { signal, computed, effect, batch, flushSync } from "${p("signals")}";
import { createOwner, runWithOwner, ownEffect, onCleanup, disposeOwner } from "${p("core")}";

const owner = createOwner();
const count = signal(0);
const doubled = computed(() => count.value * 2);

runWithOwner(owner, () => {
  ownEffect(() =>
    effect(() => {
      console.log("Targeted update:", doubled.value);
      return () => { /* per-rerun cleanup */ };
    })
  );
  onCleanup(() => console.log("Owner disposed cleanly"));
});

batch(() => {
  count.value = 1;
  count.value = 2; // Effect runs once with doubled.value === 4
});

flushSync();
disposeOwner(owner); // Dispose registered owned resources`;

export const DOC_ROUTER_SNIPPET = "// src/routes.tsx — optional Router package, not required for static sites\nimport { createOwner, disposeOwner } from \"@zaakiyjs/core\";\nimport { createRouter, createBrowserHistory, defineRoute } from \"@zaakiyjs/router\";\n\nexport async function startSiteRouter(host: Element) {\n  const owner = createOwner();\n  const catalog = defineRoute({\n    id: \"catalog\", path: \"/catalog\",\n    adapter: { render: () => ({\n      node: (<main><h1>Catalog</h1></main>) as unknown as Node\n    }) }\n  });\n  const router = createRouter({\n    owner, history: createBrowserHistory(window),\n    routes: [\n      { id: \"home\", path: \"/\", adapter: { render: () => ({\n        node: (<main><h1>Home</h1></main>) as unknown as Node\n      }) } },\n      catalog,\n      { id: \"not-found\", path: \"/*\", adapter: { render: () => ({\n        node: (<main><h1>Not found</h1></main>) as unknown as Node\n      }) } }\n    ]\n  });\n  router.attachOutlet(host);\n  try { await router.start(); }\n  catch (error) { try { router.dispose(); } finally { disposeOwner(owner); } throw error; }\n  return {\n    navigateToCatalog: () => router.navigate({ route: catalog, params: {} }),\n    dispose: () => { try { router.dispose(); } finally { disposeOwner(owner); } }\n  };\n}";

export const DOC_FORMS_SNIPPET = "// ContactForm.tsx — requires @zaakiyjs/forms and a real server endpoint\nimport { createForm } from \"@zaakiyjs/forms\";\nimport { signal } from \"@zaakiyjs/signals\";\n\ninterface ContactValues { email: string; message: string }\nexport function ContactForm() {\n  const outcome = signal(\"\");\n  const form = createForm<ContactValues, void>({\n    initialValues: { email: \"\", message: \"\" },\n    errorVisibility: \"touched\",\n    onSubmit: async (values, { signal }) => {\n      const response = await fetch(\"/api/contact\", {\n        method: \"POST\", headers: { \"content-type\": \"application/json\" },\n        body: JSON.stringify(values), signal\n      });\n      if (!response.ok) throw new Error(\"Contact request failed\");\n    }\n  });\n  const email = form.field(\"email\", {\n    required: true, validateOn: [\"change\", \"blur\"],\n    validators: [v => v.includes(\"@\") ? undefined : \"Enter a valid email\"]\n  });\n  const message = form.field(\"message\", { required: true });\n  const submit = async (event: SubmitEvent) => {\n    event.preventDefault();\n    outcome.value = \"\";\n    const result = await form.submit();\n    outcome.value = result.status === \"success\" ? \"Message sent\" :\n      result.status === \"invalid\" ? \"Review the marked fields\" :\n      result.status === \"duplicate\" ? \"Submission already in progress\" :\n      \"Could not submit. Review the request before retrying.\";\n  };\n  return <form onSubmit={submit}>\n    <label>Email\n      <input type=\"email\" required value={email.value.value}\n        aria-invalid={email.ariaInvalid.value}\n        aria-describedby=\"email-error\"\n        onInput={e => {\n          if (e.currentTarget instanceof HTMLInputElement)\n            email.value.value = e.currentTarget.value;\n        }} onBlur={() => email.blur()} />\n    </label>\n    <p id=\"email-error\">{email.visibleErrors.value[0]?.message ?? \"\"}</p>\n    <label>Message\n      <textarea required value={message.value.value}\n        aria-invalid={message.ariaInvalid.value} aria-describedby=\"message-error\"\n        onInput={e => {\n          if (e.currentTarget instanceof HTMLTextAreaElement)\n            message.value.value = e.currentTarget.value;\n        }} onBlur={() => message.blur()} />\n    </label>\n    <p id=\"message-error\">{message.visibleErrors.value[0]?.message ?? \"\"}</p>\n    <button type=\"submit\" disabled={form.submitting.value}>Send</button>\n    <p role=\"status\">{outcome.value}</p>\n  </form>;\n}";

export const DOC_HTTP_ASYNC_SNIPPET = "import { createHttpClient } from \"@zaakiyjs/http\";\nimport { createResource, createTask } from \"@zaakiyjs/async\";\nimport { onCleanup } from \"@zaakiyjs/core\";\n\ninterface Profile { name: string }\nconst profileSchema = {\n  parse(value: unknown): Profile {\n    if (typeof value !== \"object\" || value === null ||\n        !(\"name\" in value) || typeof value.name !== \"string\")\n      throw new Error(\"Invalid profile response\");\n    return { name: value.name };\n  }\n};\n// Call inside a component or owner-scoped ViewModel, not at module scope.\nexport function createProfileViewModel() {\n  const http = createHttpClient({ baseURL: \"/api/\", timeoutMs: 10000 });\n  onCleanup(() => http.dispose());\n  const profile = createResource({\n    load: ({ signal }) => http.get<Profile>(\"/api/me\", {\n      signal, responseSchema: profileSchema\n    }),\n    eager: true\n  });\n  const save = createTask<{ name: string }, Profile>({\n    execute: ({ input, signal }) => http.post<Profile, { name: string }>(\n      \"/api/me\", input, { signal, responseSchema: profileSchema }\n    ),\n    concurrency: \"reject\"\n  });\n  return { profile, save };\n}";

export const api = createHttpClient({
  baseUrl: "/api",
  auth: {
    // Attach short-lived access token or rely on HttpOnly session cookies
    getHeaders: () => ({ "x-csrf-token": readCsrfToken() })
  },
  interceptors: {
    onError: (error) => {
      if (error.status === 401) window.location.assign("/login");
      throw error;
    }
  }
});

// Owner-scoped abortable read (auto-cancels on navigation/unmount)
export const profileResource = createResource({
  load: ({ signal }) => api.get("/me", { signal })
});

// Explicit mutation task with stale-result protection
export const saveProfileTask = createTask({
  run: (payload: { name: string }, { signal }) =>
    api.post("/me", { body: payload, signal })
});`;

export const DOC_PROXY_AUTH_SNIPPET = "// server/gateway.ts (Node only). Application must implement verifySession.\nimport { createServer } from \"node:http\";\nimport { createProxyRouter, createNodeHttpHandler } from \"@zaakiyjs/proxy\";\nimport { verifySession } from \"./session.js\";\n\nconst origin = process.env.CATALOG_API_URL;\nif (!origin) throw new Error(\"CATALOG_API_URL is required\");\nconst gateway = createProxyRouter({\n  upstreams: { catalog: { origin } },\n  authenticate: ({ request }) => verifySession(request.headers.cookie),\n  routes: [{\n    id: \"catalog-read\", path: \"/api/catalog/*\", upstream: \"catalog\",\n    methods: [\"GET\"], access: \"authenticated\",\n    authorize: ({ principal }) =>\n      principal.permissions?.includes(\"catalog:read\") === true,\n    rateLimit: { by: \"principal\", max: 100, windowMs: 60000 }\n  }]\n});\ncreateServer(createNodeHttpHandler(gateway)).listen(8080);";

export const apiProxy = createProxyRouter({
  upstreams: {
    coreApi: {
      origin: "https://internal-api.example.com",
      headers: { authorization: \`Bearer \${process.env.INTERNAL_API_SECRET}\` }
    }
  },
  routes: [
    {
      path: "/api/projects/*",
      methods: ["GET", "POST"],
      upstream: "coreApi",
      // Server-side authentication & authorization
      authenticate: async (req) => verifySessionCookie(req.headers.cookie),
      authorize: async ({ principal, method }) =>
        method === "GET" || principal.roles.includes("editor"),
      rateLimit: { max: 60, windowMs: 60_000, store: new MemoryRateLimitStore() }
    }
  ]
});`;

export const DOC_BRAND_THEME_SNIPPET = `// zaakiy.config.ts — Centralized brand, typography, motion & light/dark tokens
import { defineStyleConfig } from "${p("styles")}";

export default defineStyleConfig({
  brand: {
    identity: { name: "ZaakiyJS", slug: "zaakiyjs" },
    colors: {
      primary: "#191A23",
      accent: "#B9FF66",
      background: "#FFFFFF",
      surface: "#F3F3F3",
      foreground: "#191A23",
      muted: "#4B4E5E",
      border: "#191A23",
      focus: "#1D4ED8"
    },
    fonts: {
      brand: "'Anta', sans-serif",
      heading: "'DM Serif Display', Georgia, serif",
      sans: "'Karla', ui-sans-serif, system-ui, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, monospace"
    },
    radii: { chip: "7px", button: "14px", card: "18px" },
    motion: {
      durations: { feedback: "120ms", enter: "220ms" },
      easings: { standard: "cubic-bezier(0.2, 0, 0, 1)" }
    },
    appearance: {
      light: { colors: { background: "#FFFFFF", foreground: "#191A23" } },
      dark:  { colors: { background: "#111218", foreground: "#F9FAFB" } }
    }
  },
  mode: "light",
  safelist: []
});

/* Emitted CSS custom properties in virtual:zaakiy-styles.css:
   --z-color-primary, --z-color-accent, --z-font-heading,
   --z-font-sans, --z-radius-card, --z-duration-enter, --z-easing-standard */`;

export const DOC_MOTION_SNIPPET = `import { onMount, onCleanup } from "${p("core")}";
import { animateElement, observeViewport } from "${p("motion")}";

export function useReveal(selector: string) {
  onMount(() => {
    const el = document.querySelector(selector);
    if (!el) return;
    const handle = observeViewport(el, {
      once: true,
      threshold: 0.1,
      onEnter: () => {
        animateElement(el, {
          keyframes: [
            { opacity: 0.25, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ],
          duration: 220,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
          reducedMotion: "respect"
        });
      }
    });
    onCleanup(() => handle.dispose());
  });
}`;

export const DOC_SEO_SNIPPET = "// Build/server only: install the matching SEO package.\nimport { defineMetadata, renderMetadata, generateSitemaps } from \"@zaakiyjs/seo\";\n\nconst siteURL = \"https://shop.example.com\";\nconst metadata = defineMetadata({\n  title: \"Acme Shop\",\n  description: \"Browse our catalog and product information.\",\n  canonical: \"/\",\n  openGraph: { title: \"Acme Shop\", type: \"website\", image: \"/social.png\" }\n});\nconst head = renderMetadata(metadata, { siteURL, status: 200 });\nconsole.log(head.html); // insert into trusted HTML head\nconst sitemap = await generateSitemaps([\n  { loc: \"/\", published: true }, { loc: \"/catalog/\", published: true }\n], { siteURL, trailingSlash: \"always\" });\n// Write each file.filename and file.xml into your public output directory.\n";

export const homeMeta = defineMetadata({
  title: "ZaakiyJS — The Compiler-First Frontend Framework",
  description: "Independent TypeScript/TSX compiler-first frontend framework.",
  robots: { index: true, follow: true }
});

export const appSchema = defineStructuredData({
  "@type": "SoftwareApplication",
  name: "ZaakiyJS",
  applicationCategory: "DeveloperApplication",
  license: "https://opensource.org/licenses/MIT"
});

// Server-side HTML head serialization
const headHtml = serializeHeadTags(homeMeta) + serializeJsonLd(appSchema);`;
