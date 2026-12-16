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

export const DOC_CLI_GEN_SNIPPET = `zaakiy g component UserCard
zaakiy g feature users --architecture mvvm
zaakiy g page products --layout StoreLayout
zaakiy g viewmodel Product
zaakiy g model Product
zaakiy g store Cart --scope app
zaakiy g resource Products --abortable
zaakiy g task SaveProduct --abortable
zaakiy g proxy Catalog
zaakiy g form Checkout
zaakiy g animation FadeUp`;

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

export const DOC_SIGNALS_SNIPPET = `import { signal, computed, effect, batch } from "${p("signals")}";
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

disposeOwner(owner); // Zero retained effects or listeners`;

export const DOC_ROUTER_SNIPPET = `import { defineRoute, definePageAdapter, createRouter, createBrowserHistory } from "${p("router")}";

const dashboardRoute = defineRoute({
  id: "dashboard",
  path: "/dashboard/:teamId",
  guard: ({ services }) => {
    if (!services.auth.isAuthenticated()) {
      return { allow: false, redirect: "/login" };
    }
    return { allow: true };
  },
  loader: async ({ params, signal }) => {
    const res = await fetch(\`/api/teams/\${params.teamId}\`, { signal });
    return res.json();
  }
});

const router = createRouter({
  routes: [dashboardRoute],
  history: createBrowserHistory()
});`;

export const DOC_FORMS_SNIPPET = `import { createForm } from "${p("forms")}";

const loginForm = createForm({
  initialValues: { email: "", password: "" },
  validators: {
    email: (value) => (value.includes("@") ? null : "Enter a valid email address"),
    password: (value) => (value.length >= 12 ? null : "Use at least 12 characters")
  },
  onSubmit: async (values, { signal }) => {
    await fetch("/api/auth/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
      signal
    });
  }
});`;

export const DOC_HTTP_ASYNC_SNIPPET = `import { createHttpClient } from "${p("http")}";
import { createResource, createTask } from "${p("async")}";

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

export const DOC_PROXY_AUTH_SNIPPET = `// Server-only API Gateway — NEVER import in browser bundles (enforced by ZV3001)
import { createProxyRouter, MemoryRateLimitStore } from "${p("proxy")}";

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

export const DOC_MOTION_SNIPPET = `import { onMount } from "${p("core")}";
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
    return () => handle.dispose();
  });
}`;

export const DOC_SEO_SNIPPET = `import { defineMetadata, defineStructuredData, serializeHeadTags, serializeJsonLd } from "${p("seo")}";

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
