/**
 * Zero-dependency, XSS-safe (native DOM textContent) syntax highlighter
 * styled with the GitHub Dark / GitHub CLI color theme.
 */

type TokenKind =
  | "plain"
  | "cmt"
  | "str"
  | "kw"
  | "fn"
  | "tag"
  | "num"
  | "flag"
  | "prop";

interface Token {
  readonly kind: TokenKind;
  readonly value: string;
}

const originalSources = new WeakMap<HTMLElement, string>();

export function readHighlightedCode(element: HTMLElement): string {
  return originalSources.get(element) ?? element.textContent ?? "";
}

const TS_KEYWORDS = new Set([
  "import", "export", "from", "default", "const", "let", "var", "function",
  "return", "async", "await", "if", "else", "for", "of", "in", "new",
  "throw", "try", "catch", "type", "interface", "readonly", "satisfies",
  "true", "false", "null", "undefined", "as", "extends", "implements", "class",
  "void", "while", "switch", "case", "break", "continue", "finally", "typeof",
  "instanceof", "keyof", "delete", "using"
]);

const CLI_COMMANDS = new Set([
  "npx", "npm", "pnpm", "node", "cd", "zaakiy", "git"
]);

function tokenizeLine(line: string, isShell: boolean): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const rest = line.slice(i);

    // Full-line or inline comments
    if ((isShell && rest.startsWith("#")) || rest.startsWith("//") || rest.startsWith("/*")) {
      tokens.push({ kind: "cmt", value: rest });
      break;
    }

    // Strings ("...", '...', `...`)
    if (rest[0] === '"' || rest[0] === "'" || rest[0] === "`") {
      const quote = rest[0];
      let j = 1;
      while (j < rest.length) {
        if (rest[j] === "\\" && j + 1 < rest.length) {
          j += 2;
          continue;
        }
        if (rest[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ kind: "str", value: rest.slice(0, j) });
      i += j;
      continue;
    }

    // CLI flags (--project, -D)
    if (isShell) {
      const flagMatch = rest.match(/^--?[a-zA-Z0-9-]+/);
      if (flagMatch) {
        tokens.push({ kind: "flag", value: flagMatch[0] });
        i += flagMatch[0].length;
        continue;
      }
    }

    // JSX tags (<section, </button>, <strong)
    if (!isShell) {
      const tagMatch = rest.match(/^<\/?[a-zA-Z][a-zA-Z0-9-]*/);
      if (tagMatch) {
        tokens.push({ kind: "tag", value: tagMatch[0] });
        i += tagMatch[0].length;
        continue;
      }
    }

    // Numbers
    const numMatch = rest.match(/^\b\d+(?:_\d+)*(?:\.\d+)?\b/);
    if (numMatch) {
      tokens.push({ kind: "num", value: numMatch[0] });
      i += numMatch[0].length;
      continue;
    }

    // Identifiers, keywords, CLI commands, function calls, object keys
    const idMatch = rest.match(/^[@a-zA-Z_$][a-zA-Z0-9_$-]*/);
    if (idMatch) {
      const word = idMatch[0];
      const after = rest.slice(word.length);
      if (isShell && CLI_COMMANDS.has(word)) {
        tokens.push({ kind: "fn", value: word });
      } else if (!isShell && TS_KEYWORDS.has(word)) {
        tokens.push({ kind: "kw", value: word });
      } else if (!isShell && after.startsWith("(")) {
        tokens.push({ kind: "fn", value: word });
      } else if (!isShell && /^\s*:/.test(after)) {
        tokens.push({ kind: "prop", value: word });
      } else if (word.startsWith("@")) {
        tokens.push({ kind: "str", value: word });
      } else {
        tokens.push({ kind: "plain", value: word });
      }
      i += word.length;
      continue;
    }

    // Single punctuation / whitespace character
    tokens.push({ kind: "plain", value: rest[0] ?? "" });
    i += 1;
  }

  return tokens;
}

/**
 * Renders Prettier-structured, line-numbered, GitHub Dark highlighted code
 * into a <code> element using safe native DOM nodes (zero innerHTML).
 */
export function renderHighlightedCode(
  codeEl: HTMLElement | null,
  source: string,
  lang: string
): void {
  if (!codeEl || typeof document === "undefined") return;
  const isShell = /^(cli|bash|sh|shell|pnpm|terminal)$/i.test(lang.trim());
  originalSources.set(codeEl, source);
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const frag = document.createDocumentFragment();

  for (let idx = 0; idx < lines.length; idx++) {
    const lineText = lines[idx] ?? "";
    const row = document.createElement("span");
    row.className = "gh-line";

    const num = document.createElement("span");
    num.className = "gh-ln";
    num.setAttribute("aria-hidden", "true");
    num.setAttribute("data-line", String(idx + 1));
    row.appendChild(num);

    const content = document.createElement("span");
    content.className = "gh-code";

    const tokens = tokenizeLine(lineText, isShell);
    if (tokens.length === 0) {
      content.textContent = "";
    } else {
      for (const tok of tokens) {
        if (tok.kind === "plain") {
          content.appendChild(document.createTextNode(tok.value));
        } else {
          const span = document.createElement("span");
          span.className = `gh-${tok.kind}`;
          span.textContent = tok.value;
          content.appendChild(span);
        }
      }
    }

    row.appendChild(content);
    frag.appendChild(row);
  }

  codeEl.replaceChildren(frag);
}
