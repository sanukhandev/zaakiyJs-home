export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface AdvantageCardItem {
  readonly id: string;
  readonly titleLine1: string;
  readonly titleLine2: string;
  readonly description: string;
  readonly surface: "grey" | "green" | "dark";
  readonly chipTone: "green" | "white";
  readonly anchor: string;
  readonly linkLabel: string;
}

export interface ComparisonRow {
  readonly capability: string;
  readonly zaakiy: string;
  readonly react: string;
}

export interface PipelineStage {
  readonly id: string;
  readonly step: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly summary: string;
  readonly artifact: string;
  readonly contractNote: string;
}

export interface AiCapability {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
}

export interface PerformancePrinciple {
  readonly number: string;
  readonly title: string;
  readonly detail: string;
}

export const GITHUB_REPO_URL = "https://github.com/sanukhandev/zaakiyjs";
export const GITHUB_PROFILE_URL = "https://github.com/sanukhandev";
export const FOUNDER_WEBSITE_URL = "https://sanukhan.dev";

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Features", href: "#advantage" },
  { label: "Why ZaakiyJS", href: "#comparison" },
  { label: "Architecture", href: "#architecture" },
  { label: "AI Design", href: "#ai-design" },
  { label: "Documentation", href: "#developer-experience" },
  { label: "About", href: "#about" },
  { label: "GitHub", href: GITHUB_REPO_URL, external: true }
];

export const HERO_LABELS: readonly string[] = [
  "Compiler-first",
  "Fine-grained reactivity",
  "Native DOM",
  "Open source"
];

export const ADVANTAGE_CARDS: readonly AdvantageCardItem[] = [
  {
    id: "compiler",
    titleLine1: "Compiler-first",
    titleLine2: "architecture",
    description:
      "Move eligible application analysis and optimization into the build pipeline, producing efficient browser-ready output.",
    surface: "grey",
    chipTone: "green",
    anchor: "#architecture",
    linkLabel: "Inspect pipeline"
  },
  {
    id: "reactivity",
    titleLine1: "Fine-grained",
    titleLine2: "reactivity",
    description:
      "Signals establish explicit reactive dependencies, allowing affected bindings to update without requiring unrelated component work.",
    surface: "green",
    chipTone: "white",
    anchor: "#developer-experience",
    linkLabel: "Try live signals"
  },
  {
    id: "native-dom",
    titleLine1: "Native DOM",
    titleLine2: "rendering",
    description:
      "Compile supported UI expressions into targeted DOM operations without requiring a virtual DOM runtime.",
    surface: "dark",
    chipTone: "white",
    anchor: "#comparison",
    linkLabel: "Compare runtime"
  },
  {
    id: "styling",
    titleLine1: "Integrated",
    titleLine2: "styling",
    description:
      "Build consistent, responsive interfaces using brand tokens, utility styling and deterministic CSS generation.",
    surface: "grey",
    chipTone: "green",
    anchor: "#performance",
    linkLabel: "Explore principles"
  },
  {
    id: "motion",
    titleLine1: "Native",
    titleLine2: "motion",
    description:
      "Create expressive animations, transitions, gestures and micro-interactions using browser-native capabilities and ZaakiyJS Motion.",
    surface: "green",
    chipTone: "white",
    anchor: "#architecture",
    linkLabel: "See motion flow"
  },
  {
    id: "ai-native",
    titleLine1: "AI-native",
    titleLine2: "development",
    description:
      "Use optional AI-assisted design and development intelligence while keeping production applications independent of AI services.",
    surface: "dark",
    chipTone: "green",
    anchor: "#ai-design",
    linkLabel: "Discover plugin"
  }
];

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    capability: "Rendering model",
    zaakiy: "Compiler-generated targeted DOM bindings",
    react: "Component rendering and reconciliation"
  },
  {
    capability: "Reactivity",
    zaakiy: "Fine-grained signals",
    react: "State-driven rendering with optimization mechanisms"
  },
  {
    capability: "Compiler",
    zaakiy: "Framework-specific compiler-first pipeline",
    react: "React Compiler optimizations where enabled"
  },
  {
    capability: "Styling",
    zaakiy: "Integrated brand and utility styling capabilities",
    react: "Multiple external or application-selected styling solutions"
  },
  {
    capability: "Animation",
    zaakiy: "Native-first optional motion package",
    react: "CSS, browser APIs and ecosystem libraries"
  },
  {
    capability: "AI integration",
    zaakiy: "Optional framework-aware development intelligence",
    react: "AI tooling primarily through the broader ecosystem"
  },
  {
    capability: "Runtime design",
    zaakiy: "No mandatory virtual DOM",
    react: "React rendering runtime"
  }
];

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: "source",
    step: "01",
    label: "TypeScript / TSX",
    shortLabel: "TSX Source",
    summary:
      "Author strict TypeScript components with familiar TSX syntax, explicit signals from @zaakiyjs/signals and typed native DOM events.",
    artifact: [
      "const count = signal(0);",
      "",
      "export function Badge() {",
      '  return <span class="badge">{count.value}</span>;',
      "}"
    ].join("\n"),
    contractNote: "Strict TypeScript with jsx: preserve and jsxImportSource: @zaakiyjs/core."
  },
  {
    id: "compiler",
    step: "02",
    label: "Compiler",
    shortLabel: "Compiler",
    summary:
      "The @zaakiyjs/compiler analyzer parses TSX modules, checks supported grammar and type boundaries, and separates static markup from reactive expressions.",
    artifact: [
      "const parsed = parseToIR({",
      '  fileName: "Badge.tsx",',
      "  source",
      "});",
      "// -> StaticElement + DynamicText + EventBinding"
    ].join("\n"),
    contractNote: "Fatal diagnostics block unsafe emission; no silent runtime JSX fallback."
  },
  {
    id: "ir",
    step: "03",
    label: "Intermediate Representation",
    shortLabel: "IR Document",
    summary:
      "A versioned, JSON-serializable IR Document records StaticText, StaticElement, DynamicText, PropertyBinding, EventBinding, ConditionalBlock, KeyedLoop and StyleToken nodes.",
    artifact: [
      "{",
      "  irVersion: 1,",
      "  nodes: [",
      '    { kind: "StaticElement", tag: "span" },',
      '    { kind: "DynamicText", reactive: true },',
      '    { kind: "StyleToken", token: "badge" }',
      "  ]",
      "}"
    ].join("\n"),
    contractNote: "IR v1 schema stays stable and inspectable across build and SSR stages."
  },
  {
    id: "optimization",
    step: "04",
    label: "Optimization",
    shortLabel: "Optimize IR",
    summary:
      "validateIR and optimizeIR hoist static template structure, deduplicate extracted style tokens and isolate fine-grained reactive leaf bindings.",
    artifact: [
      "const optimized = optimizeIR(parsed.document);",
      "// Hoists static templates and isolates reactive leaf slots"
    ].join("\n"),
    contractNote: "Eligible work happens at build time rather than repeating on every state change."
  },
  {
    id: "emit",
    step: "05",
    label: "JavaScript + CSS",
    shortLabel: "JS + CSS",
    summary:
      "emitJavaScript generates compact DOM wiring modules while @zaakiyjs/styles compiles brand tokens (--z-*) and extracted utilities into deterministic CSS.",
    artifact: [
      "// Emitted deterministic production assets",
      'import "virtual:zaakiy-styles.css";',
      "// dist/assets/index.js + dist/assets/zaakiy-styles.css"
    ].join("\n"),
    contractNote: "Development AI tooling and server-only modules never enter browser bundles."
  },
  {
    id: "dom",
    step: "06",
    label: "Native DOM",
    shortLabel: "Native DOM",
    summary:
      "Signals wire directly into owner-scoped effects that mutate only the affected text node or attribute, with automatic cleanup when an owner disposes.",
    artifact: [
      "// Direct targeted DOM mutation (0 VDOM diff)",
      "count.value += 1;",
      "textNode.data = String(count.value);"
    ].join("\n"),
    contractNote: "Zero virtual DOM diffing; preserves native focus, identity and browser semantics."
  }
];

export const AI_CAPABILITIES: readonly AiCapability[] = [
  {
    id: "ui-ux",
    title: "UI/UX design intelligence",
    detail: "Generates deterministic semantic token baselines and layout playbooks tailored to brand identity."
  },
  {
    id: "figma",
    title: "Figma-driven development",
    detail: "Translates inspected Figma nodes, typography scales, spacing and surfaces into native ZaakiyJS primitives."
  },
  {
    id: "motion",
    title: "Native motion recommendations",
    detail: "Provides CSS-first and WAAPI timing, easing and reduced-motion policies aligned with @zaakiyjs/motion."
  },
  {
    id: "compiler-aware",
    title: "Compiler-aware development",
    detail: "Follows verified ZaakiyJS compiler contracts, signal ownership and strict TypeScript conventions."
  },
  {
    id: "a11y",
    title: "Accessibility validation",
    detail: "Validates opaque sRGB contrast ratios against WCAG 2.2 AA/AAA and enforces keyboard and landmark checks."
  },
  {
    id: "perf",
    title: "Performance optimization",
    detail: "Evaluates measured production budgets for bundle size, LCP, CLS and INP without fabricating scores."
  },
  {
    id: "mcp",
    title: "Local MCP design tools",
    detail: "Runs locally as an MCP server for design tokens, component discovery, contrast and structured review."
  }
];

export const AI_WORKFLOW_STEPS: readonly string[] = [
  "Figma Design",
  "Design Intelligence",
  "ZaakiyJS Builder",
  "Native Application",
  "Quality Review"
];

export const PERFORMANCE_PRINCIPLES: readonly PerformancePrinciple[] = [
  {
    number: "01",
    title: "Perform eligible optimization at compile time",
    detail: "Hoist static subtrees, extract style tokens and validate bindings during the build rather than at runtime."
  },
  {
    number: "02",
    title: "Update only the affected reactive bindings",
    detail: "Signals track fine-grained readers so a state change updates its exact DOM text or attribute binding."
  },
  {
    number: "03",
    title: "Preserve native browser behavior",
    detail: "Work directly with native HTML elements, standard events, CSS custom properties and browser WAAPI."
  },
  {
    number: "04",
    title: "Reduce unnecessary runtime work",
    detail: "Eliminate mandatory virtual DOM tree construction and diff passes on targeted reactive updates."
  },
  {
    number: "05",
    title: "Keep optional features independently importable",
    detail: "Adopt motion, SEO, forms, routing or SSR only when an application genuinely needs them."
  },
  {
    number: "06",
    title: "Prioritize memory management and owner-scoped cleanup",
    detail: "Tie effects, observers and animation handles to explicit @zaakiyjs/core owners so disposal is deterministic."
  },
  {
    number: "07",
    title: "Keep development AI outside production browser bundles",
    detail: "AI design skills and MCP tools assist developers locally; shipped browser bundles stay completely independent."
  }
];
