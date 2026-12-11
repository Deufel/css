// highlight.js — syntax highlighting, coloured by the colour engine
// Pattern: <pre><code class="css">…</code></pre>  (or class="language-css")
// Languages: css, html, python (py), javascript (js), go, sqlite (sql)
// By: Michael Deufel
//
// Tokens are painted with the CSS Custom Highlight API, so there are no
// spans: the code stays one text node. A ::highlight() rule can't set a
// knob (--fg and --hue-shift are ignored there), but var() inside it does
// read the custom properties of the element the text sits in. So each
// role's colour is the engine's own ink walk, written out with that
// role's knob values:
//
//   --fg ≥ 0   color-mix(in oklch, var(--_surf), oklch(from var(--_ink-c) l c calc(h + shift)) fg%)
//   --fg < 0   color-mix(in oklch, var(--_surf), var(--_ink-n) |fg|%)
//
// That is exactly the colour a <span style="--fg: …; --hue-shift: …">
// would get in the same place (checked pixel for pixel in Chromium). So the
// colours follow --hue, --chroma, the theme, a .u-dark pocket and the pre's
// own surface, live, with no stylesheet of token classes and no re-run when
// the theme changes. The script writes its few rules itself, into
// @layer highlight, so any unlayered rule of yours wins.
//
// Re-tune a role:  highlightAll.roles.string = { fg: 0.9, shift: -100 }; highlightAll();
// Override in CSS: ::highlight(hl-string) { color: … }
// New content:     highlightAll(root)

if (typeof window !== 'undefined' && window.__highlightLoaded) {
  /* already evaluated in this realm: a <script> can re-run on re-render or
     hot reload, and a second top-level `const` would throw. No-op. */
} else {
if (typeof window !== 'undefined') window.__highlightLoaded = true;

// Each role is a pair of knobs: --fg (ink, -1..1) and --hue-shift (degrees
// from the page's --hue). Positive --fg is the coloured ink; negative is
// the neutral ink, so the quiet roles recede toward the surface.
const ROLES = {
  keyword:     { fg: 0.9,   shift: 0 },     // the page's own hue
  tag:         { fg: 0.9,   shift: 0 },
  selector:    { fg: 0.9,   shift: 0 },
  atrule:      { fg: 0.85,  shift: 45 },
  decorator:   { fg: 0.85,  shift: 45 },
  doctype:     { fg: 0.7,   shift: 45 },
  function:    { fg: 0.85,  shift: 60 },
  class:       { fg: 0.85,  shift: -45 },
  type:        { fg: 0.85,  shift: -45 },
  builtin:     { fg: 0.8,   shift: 90 },
  property:    { fg: 0.8,   shift: -25 },
  attribute:   { fg: 0.8,   shift: -25 },
  variable:    { fg: 0.8,   shift: 120 },
  parameter:   { fg: 0.8,   shift: 120 },
  identifier:  { fg: 0.75,  shift: 120 },
  string:      { fg: 0.85,  shift: -110 },
  value:       { fg: 0.85,  shift: -110 },
  number:      { fg: 0.85,  shift: 170 },
  unit:        { fg: 0.85,  shift: 170 },
  entity:      { fg: 0.85,  shift: 170 },
  comment:     { fg: -0.5 },
  operator:    { fg: -0.75 },
  punctuation: { fg: -0.55 },
  bracket:     { fg: -0.55 },
};

const CSS_LANG = [
  ['comment',     /\/\*[\s\S]*?\*\//g],
  ['string',      /"[^"]*"|'[^']*'/g],
  ['atrule',      /@[\w-]+/g],
  ['variable',    /--[\w-]+/g],
  ['unit',        /\b\d*\.?\d+(?:px|rem|em|%|vw|vh|svh|svw|dvh|dvw|ch|ex|fr|deg|rad|turn|ms|s|lh)\b/g],
  ['number',      /\b\d*\.?\d+\b/g],
  ['property',    /(?:^|(?<=[{;])\s*)[\w-]+(?=\s*:)/gm],
  ['selector',    /^[ \t]*([^{};@/][^{};]*?)(?=\s*\{)/gm],
  ['punctuation', /[{}();]/g],
];

const HTML_LANG = [
  ['comment',   /<!--[\s\S]*?-->/g],
  ['doctype',   /<!DOCTYPE[^>]*>/gi],
  ['entity',    /&[#\w]+;/g],
  ['value',     /(?<==\s*)"[^"]*"|(?<==\s*)'[^']*'/g],
  ['tag',       /(?<=<\/?)[\w-]+/g],
  ['attribute', /\b[\w-]+(?=\s*=|\s*\/?>)/g],
  ['bracket',   /<\/?|\/?>/g],
];

const PY_KEYWORDS =
  'False|None|True|and|as|assert|async|await|break|class|continue|def|del|'
  + 'elif|else|except|finally|for|from|global|if|import|in|is|lambda|'
  + 'nonlocal|not|or|pass|raise|return|try|while|with|yield|match|case';
const PY_BUILTINS =
  'abs|all|any|ascii|bin|bool|bytearray|bytes|callable|chr|classmethod|'
  + 'compile|complex|delattr|dict|dir|divmod|enumerate|eval|exec|filter|'
  + 'float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|'
  + 'int|isinstance|issubclass|iter|len|list|locals|map|max|memoryview|min|'
  + 'next|object|oct|open|ord|pow|print|property|range|repr|reversed|round|'
  + 'set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|vars|zip|'
  + 'self|cls';

const PYTHON_LANG = [
  ['string',      /(?:[fFrRbB]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?''')/g],
  ['string',      /(?:[fFrRbB]{1,2})?(?:"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/g],
  ['comment',     /#[^\n]*/g],
  ['decorator',   /@[\w.]+/g],
  ['function',    /(?<=\bdef\s+)[a-zA-Z_]\w*/g],
  ['class',       /(?<=\bclass\s+)[a-zA-Z_]\w*/g],
  ['keyword',     new RegExp(`\\b(?:${PY_KEYWORDS})\\b`, 'g')],
  ['builtin',     new RegExp(`\\b(?:${PY_BUILTINS})\\b`, 'g')],
  ['number',      /\b(?:0[xX][\da-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)\b/g],
  ['operator',    /->|:=|==|!=|<=|>=|\*\*|\/\/|<<|>>|[+\-*\/%<>=&|^~]/g],
  ['punctuation', /[{}()[\],;]/g],
];

const JS_KEYWORDS =
  'as|async|await|break|case|catch|class|const|continue|debugger|default|'
  + 'delete|do|else|export|extends|finally|for|from|function|if|import|in|'
  + 'instanceof|let|new|of|return|static|super|switch|this|throw|try|'
  + 'typeof|var|void|while|with|yield';

const JS_BUILTINS =
  'true|false|null|undefined|NaN|Infinity|globalThis|'
  + 'Array|Boolean|Date|Error|JSON|Map|Math|Number|Object|Promise|RegExp|'
  + 'Set|String|Symbol|WeakMap|WeakSet|'
  + 'Function|Reflect|Proxy|Intl|'
  + 'console|document|window|self';

const JAVASCRIPT_LANG = [
  ['string',      /`(?:\\.|[^`\\])*`/g],
  ['string',      /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g],
  ['comment',     /\/\/[^\n]*|\/\*[\s\S]*?\*\//g],
  ['decorator',   /@[\w.]+/g],
  ['function',    /(?<=\bfunction\s+)[a-zA-Z_$][\w$]*/g],
  ['class',       /(?<=\bclass\s+)[a-zA-Z_$][\w$]*/g],
  ['keyword',     new RegExp(`\\b(?:${JS_KEYWORDS})\\b`, 'g')],
  ['builtin',     new RegExp(`\\b(?:${JS_BUILTINS})\\b`, 'g')],
  ['number',      /\b(?:0[xX][\da-fA-F_]+n?|0[oO][0-7_]+n?|0[bB][01_]+n?|\d[\d_]*n?(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)\b/g],
  ['operator',    /=>|\?\.|\?\?|===|!==|<=|>=|\*\*|<<|>>>|>>|&&|\|\||\.\.\.|[+\-*\/%<>=&|^~!?]/g],
  ['punctuation', /[{}()[\],;:]/g],
];

const GO_KEYWORDS =
  'break|case|chan|const|continue|default|defer|else|fallthrough|for|'
  + 'func|go|goto|if|import|interface|map|package|range|return|select|'
  + 'struct|switch|type|var';

const GO_BUILTINS =
  'true|false|nil|iota|'
  + 'bool|byte|complex64|complex128|error|float32|float64|'
  + 'int|int8|int16|int32|int64|rune|string|'
  + 'uint|uint8|uint16|uint32|uint64|uintptr|any|comparable|'
  + 'append|cap|close|complex|copy|delete|imag|len|make|new|'
  + 'panic|print|println|real|recover|min|max|clear';

const GO_LANG = [
  // Raw strings first (backticks can contain newlines).
  ['string',      /`[\s\S]*?`/g],
  // Interpreted strings and rune literals.
  ['string',      /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g],
  // Comments (line + block).
  ['comment',     /\/\/[^\n]*|\/\*[\s\S]*?\*\//g],
  // Function declarations: the name after `func`, optionally with a receiver.
  ['function',    /(?<=\bfunc\s+(?:\([^)]*\)\s+)?)[a-zA-Z_]\w*/g],
  // Type declarations: the name after `type`.
  ['class',       /(?<=\btype\s+)[a-zA-Z_]\w*/g],
  ['keyword',     new RegExp(`\\b(?:${GO_KEYWORDS})\\b`, 'g')],
  // Builtins and primitive types.
  ['builtin',     new RegExp(`\\b(?:${GO_BUILTINS})\\b`, 'g')],
  // Numbers: int, float, hex, octal, binary, underscores, imaginary suffix.
  ['number',      /\b(?:0[xX][\da-fA-F_]+|0[oO]?[0-7_]+|0[bB][01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?i?)\b/g],
  // Operators: <- (channel) and := (short var decl) are Go's own.
  ['operator',    /:=|<-|\.\.\.|==|!=|<=|>=|&&|\|\||<<|>>|&\^|\+\+|--|[+\-*\/%&|^<>=!~]/g],
  ['punctuation', /[{}()[\],;.:]/g],
];

// SQL is case-insensitive, so keyword/type/function patterns carry the `i` flag.
const SQLITE_KEYWORDS =
  'ABORT|ACTION|ADD|AFTER|ALL|ALTER|ALWAYS|ANALYZE|AND|AS|ASC|ATTACH|'
  + 'AUTOINCREMENT|BEFORE|BEGIN|BETWEEN|BY|CASCADE|CASE|CAST|CHECK|COLLATE|'
  + 'COLUMN|COMMIT|CONFLICT|CONSTRAINT|CREATE|CROSS|CURRENT|CURRENT_DATE|'
  + 'CURRENT_TIME|CURRENT_TIMESTAMP|DATABASE|DEFAULT|DEFERRABLE|DEFERRED|'
  + 'DELETE|DESC|DETACH|DISTINCT|DO|DROP|EACH|ELSE|END|ESCAPE|EXCEPT|'
  + 'EXCLUDE|EXCLUSIVE|EXISTS|EXPLAIN|FAIL|FALSE|FILTER|FIRST|FOLLOWING|'
  + 'FOR|FOREIGN|FROM|FULL|GENERATED|GLOB|GROUP|GROUPS|HAVING|IF|IGNORE|'
  + 'IMMEDIATE|IN|INDEX|INDEXED|INITIALLY|INNER|INSERT|INSTEAD|INTERSECT|'
  + 'INTO|IS|ISNULL|JOIN|KEY|LAST|LEFT|LIKE|LIMIT|MATCH|MATERIALIZED|'
  + 'NATURAL|NO|NOT|NOTHING|NOTNULL|NULL|NULLS|OF|OFFSET|ON|OR|ORDER|'
  + 'OTHERS|OUTER|OVER|PARTITION|PLAN|PRAGMA|PRECEDING|PRIMARY|QUERY|RAISE|'
  + 'RANGE|RECURSIVE|REFERENCES|REGEXP|REINDEX|RELEASE|RENAME|REPLACE|'
  + 'RESTRICT|RETURNING|RIGHT|ROLLBACK|ROW|ROWS|SAVEPOINT|SELECT|SET|TABLE|'
  + 'TEMP|TEMPORARY|THEN|TIES|TO|TRANSACTION|TRIGGER|TRUE|UNBOUNDED|UNION|'
  + 'UNIQUE|UPDATE|USING|VACUUM|VALUES|VIEW|VIRTUAL|WHEN|WHERE|WINDOW|WITH|'
  + 'WITHOUT';

// Type-affinity names (not reserved words, but conventional to colour in DDL).
const SQLITE_TYPES =
  'INTEGER|INT2|INT8|INT|TINYINT|SMALLINT|MEDIUMINT|BIGINT|UNSIGNED|'
  + 'CHARACTER|VARCHAR|NVARCHAR|NCHAR|CHAR|CLOB|TEXT|'
  + 'BLOB|REAL|DOUBLE|FLOAT|NUMERIC|DECIMAL|BOOLEAN';

// Core scalar / aggregate / date / JSON built-in functions.
const SQLITE_FUNCTIONS =
  'abs|avg|changes|coalesce|concat_ws|concat|count|datetime|date|'
  + 'format|group_concat|hex|ifnull|iif|instr|json_array_length|json_array|'
  + 'json_extract|json_group_array|json_group_object|json_insert|json_object|'
  + 'json_patch|json_quote|json_remove|json_replace|json_set|json_type|'
  + 'json_valid|jsonb|json|julianday|last_insert_rowid|length|likelihood|'
  + 'likely|load_extension|lower|ltrim|max|min|nullif|octet_length|printf|'
  + 'quote|randomblob|random|round|rtrim|sign|string_agg|strftime|substring|'
  + 'substr|sum|timediff|time|total_changes|total|trim|typeof|unhex|unicode|'
  + 'unixepoch|unlikely|upper|zeroblob';

const SQLITE_LANG = [
  // Comments first: SQL comments routinely contain apostrophes ("-- don't"),
  // and `--` or `/* */` inside a string literal is rare, so claiming comment
  // ranges before strings is the more robust order for SQL (the imperative
  // languages above do the reverse, where the opposite tradeoff holds).
  ['comment',     /--[^\n]*|\/\*[\s\S]*?\*\//g],
  // Single-quoted string literals; '' is the escaped quote (no backslash escapes).
  // Line-bounded ([^'\n]) so a stray apostrophe in a comment can't desync pairing
  // and swallow the rest of the file (multi-line literals are rare in hand SQL).
  ['string',      /'(?:''|[^'\n])*'/g],
  // Quoted identifiers: "id", `id`, [id], distinct from string literals.
  ['identifier',  /"(?:""|[^"\n])*"|`(?:``|[^`\n])*`|\[[^\]\n]*\]/g],
  ['keyword',     new RegExp(`\\b(?:${SQLITE_KEYWORDS})\\b`, 'gi')],
  ['type',        new RegExp(`\\b(?:${SQLITE_TYPES})\\b`, 'gi')],
  ['function',    new RegExp(`\\b(?:${SQLITE_FUNCTIONS})\\b`, 'gi')],
  // Bind parameters: ?, ?NNN, :name, @name, $name.
  ['parameter',   /\?\d*|[:@$]\w+/g],
  ['number',      /\b0[xX][\da-fA-F]+\b|\b\d+(?:\.\d*)?(?:[eE][+-]?\d+)?\b|\.\d+(?:[eE][+-]?\d+)?/g],
  // Operators: || (concat) and ->/->> (JSON) are SQLite's own.
  ['operator',    /->>|->|\|\||<<|>>|<=|>=|==|!=|<>|[-+*\/%&|~<>=]/g],
  ['punctuation', /[(),;.]/g],
];

const languages = new Map([
  ['css',        CSS_LANG],
  ['html',       HTML_LANG],
  ['python',     PYTHON_LANG],
  ['javascript', JAVASCRIPT_LANG],
  ['go',         GO_LANG],
  ['sqlite',     SQLITE_LANG],
]);
const aliases = new Map([['js', 'javascript'], ['py', 'python'], ['sql', 'sqlite'], ['xml', 'html'], ['svg', 'html']]);

// a role's colour: the engine's ink walk with the role's knobs filled in
function ink({ fg = 1, shift = 0 }) {
  const pct = `${Math.round(Math.min(Math.abs(fg), 1) * 1000) / 10}%`;
  return fg >= 0
    ? `color-mix(in oklch, var(--_surf), oklch(from var(--_ink-c) l c calc(h + ${shift})) ${pct})`
    : `color-mix(in oklch, var(--_surf), var(--_ink-n) ${pct})`;
}

let sheet = null;
function paintRoles() {
  if (typeof CSSStyleSheet === 'undefined' || !document.adoptedStyleSheets) return;
  const rules = Object.entries(ROLES)
    .map(([role, knobs]) => `  ::highlight(hl-${role}) { color: ${ink(knobs)}; }`)
    .join('\n');
  if (!sheet) {
    sheet = new CSSStyleSheet();
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  }
  sheet.replaceSync(`@layer highlight {\n${rules}\n}`);
}

function detectLang(codeEl) {
  for (const cls of codeEl.classList) {
    const name = cls.replace(/^(?:language|lang)-/, '');
    const lang = aliases.get(name) || name;
    if (languages.has(lang)) return lang;
  }
  return null;
}

function overlapsAny(claims, start, end) {
  for (const [s, e] of claims) if (start < e && end > s) return true;
  return false;
}

// Highlights are global (one per role), so a call re-scans the whole
// document; `root` only narrows which blocks are re-tokenised when the
// rest of the page hasn't changed. With no argument, everything.
const blocksSeen = new Map();   // code element → its ranges by role
function highlightAll(root = document) {
  if (!window.CSS?.highlights || typeof Highlight === 'undefined') return;
  paintRoles();

  const scope = root === document ? null : root;
  for (const code of blocksSeen.keys())
    if (!code.isConnected || !scope || scope.contains(code)) blocksSeen.delete(code);

  for (const code of root.querySelectorAll('pre > code')) {
    const lang = detectLang(code);
    if (!lang) continue;
    const node = code.firstChild;
    if (node?.nodeType !== Node.TEXT_NODE || node.nextSibling) continue;
    const src = node.textContent, claims = [], byRole = new Map();
    for (const [role, pattern] of languages.get(lang)) {
      const re = new RegExp(pattern.source, pattern.flags);
      for (const match of src.matchAll(re)) {
        const start = match.index, end = start + match[0].length;
        if (end === start || overlapsAny(claims, start, end)) continue;
        const range = new Range();
        range.setStart(node, start);
        range.setEnd(node, end);
        if (!byRole.has(role)) byRole.set(role, []);
        byRole.get(role).push(range);
        claims.push([start, end]);
      }
    }
    blocksSeen.set(code, byRole);
  }

  for (const role of Object.keys(ROLES)) {
    const highlight = new Highlight();
    for (const byRole of blocksSeen.values())
      for (const range of byRole.get(role) || []) highlight.add(range);
    if (highlight.size > 0) CSS.highlights.set(`hl-${role}`, highlight);
    else CSS.highlights.delete(`hl-${role}`);
  }
}

highlightAll.roles = ROLES;
highlightAll.languages = languages;

// Expose for dynamically rendered content.
if (typeof window !== 'undefined') window.highlightAll = highlightAll;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => highlightAll());
} else {
  highlightAll();
}

}  // end idempotent load guard
