import { useState, useRef, useCallback, useEffect } from "react";
import {
  Layers2, Search, Settings2, Download, ExternalLink, Copy, Check,
  RefreshCw, Smartphone, Tablet, Monitor, ZoomIn, ZoomOut,
  Sparkles, SendHorizontal, MessageSquarePlus,
  FileCode2, Palette, Braces, FileJson, FileType2, ChevronRight,
  Play, Component, Terminal,
} from "lucide-react";
import { TEMPLATES, type Template } from "@/data/templates";

// ─── Types ────────────────────────────────────────────────────────────────────
type FileType = "html" | "css" | "js" | "json" | "ts" | "jsx" | "python";
type Mode = "build" | "clone" | "edit";
type Status = "ready" | "busy" | "error";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ProjectFiles {
  html: string;
  css: string;
  js: string;
  json: string;
  ts: string;
  jsx: string;
  python: string;
}

// ─── File Metadata ────────────────────────────────────────────────────────────
const FILE_META: Record<FileType, { label: string; lang: string; color: string; Icon: React.ElementType }> = {
  html:   { label: "index.html",  lang: "HTML",   color: "#e34c26", Icon: FileCode2 },
  css:    { label: "style.css",   lang: "CSS",    color: "#264de4", Icon: Palette },
  js:     { label: "script.js",   lang: "JS",     color: "#f7df1e", Icon: Braces },
  json:   { label: "data.json",   lang: "JSON",   color: "#88c0d0", Icon: FileJson },
  ts:     { label: "types.ts",    lang: "TS",     color: "#3178c6", Icon: FileType2 },
  jsx:    { label: "App.jsx",     lang: "REACT",  color: "#61dafb", Icon: Component },
  python: { label: "main.py",     lang: "PYTHON", color: "#3776ab", Icon: Terminal },
};

// ─── Syntax Highlighting ──────────────────────────────────────────────────────
function escHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function highlightHTML(code: string) {
  let h = escHtml(code);
  h = h.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="t-com">$1</span>');
  h = h.replace(/(&lt;\/?)([\w-]+)/g, '<span class="t-tag">$1$2</span>');
  h = h.replace(/\s([\w-]+)=(&quot;[^&]*&quot;)/g, ' <span class="t-attr">$1</span>=<span class="t-str">$2</span>');
  return h;
}
function highlightCSS(code: string) {
  let h = escHtml(code);
  h = h.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="t-com">$1</span>');
  h = h.replace(/([.#]?[\w-]+\s*\{)/g, '<span class="t-sel">$1</span>');
  h = h.replace(/([\w-]+)\s*:/g, '<span class="t-prop">$1</span>:');
  h = h.replace(/:\s*([^;{}\n]+)/g, ': <span class="t-val">$1</span>');
  return h;
}
function highlightJS(code: string) {
  let h = escHtml(code);
  h = h.replace(/(\/\/[^\n]*)/g, '<span class="t-com">$1</span>');
  h = h.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="t-com">$1</span>');
  h = h.replace(/\b(const|let|var|function|return|if|else|for|while|class|import|export|default|async|await|new|this|typeof|instanceof|null|undefined|true|false|interface|type|enum|extends|implements|readonly|public|private|protected|declare|as|from|of|in|=>)\b/g, '<span class="t-kw">$1</span>');
  h = h.replace(/(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g, '<span class="t-str">$1$2$1</span>');
  h = h.replace(/\b(\d+\.?\d*)\b/g, '<span class="t-num">$1</span>');
  h = h.replace(/\b([\w$]+)\s*\(/g, '<span class="t-fn">$1</span>(');
  return h;
}
function highlightJSON(code: string) {
  let h = escHtml(code);
  h = h.replace(/"((?:\\.|[^"\\])*)"\s*:/g, '<span class="t-attr">"$1"</span>:');
  h = h.replace(/:\s*"((?:\\.|[^"\\])*)"/g, ': <span class="t-str">"$1"</span>');
  h = h.replace(/:\s*(\d+\.?\d*)/g, ': <span class="t-num">$1</span>');
  h = h.replace(/:\s*(true|false|null)/g, ': <span class="t-kw">$1</span>');
  return h;
}
function highlightPython(code: string) {
  let h = escHtml(code);
  h = h.replace(/(#[^\n]*)/g, '<span class="t-com">$1</span>');
  h = h.replace(/("""[\s\S]*?"""|\'\'\'[\s\S]*?\'\'\')/g, '<span class="t-com">$1</span>');
  h = h.replace(/\b(def|class|import|from|return|if|elif|else|for|while|try|except|finally|with|as|pass|break|continue|lambda|yield|async|await|raise|True|False|None|and|or|not|in|is|del|global|nonlocal|assert)\b/g, '<span class="t-kw">$1</span>');
  h = h.replace(/(@[\w.]+)/g, '<span class="t-attr">$1</span>');
  h = h.replace(/(["'])((?:\\.|(?!\1)[^\\])*?)\1/g, '<span class="t-str">$1$2$1</span>');
  h = h.replace(/\b(\d+\.?\d*)\b/g, '<span class="t-num">$1</span>');
  h = h.replace(/\b([\w]+)\s*\(/g, '<span class="t-fn">$1</span>(');
  return h;
}
function highlight(code: string, lang: FileType): string {
  if (!code) return "";
  if (lang === "html") return highlightHTML(code);
  if (lang === "css") return highlightCSS(code);
  if (lang === "json") return highlightJSON(code);
  if (lang === "python") return highlightPython(code);
  return highlightJS(code);
}
function lineNumbers(code: string) {
  const n = (code || "").split("\n").length;
  return Array.from({ length: n }, (_, i) => i + 1).join("\n");
}

// ─── Animated Logo ─────────────────────────────────────────────────────────────
function LogoSVG() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 32, height: 32, overflow: "visible", flexShrink: 0 }}>
      <defs>
        <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#666666" />
        </linearGradient>
      </defs>
      <circle className="nav-ring-outer" cx="40" cy="40" r="37" stroke="url(#lg)" strokeOpacity=".15" strokeWidth="1" strokeDasharray="3 8" fill="none" />
      <circle className="nav-ring-inner" cx="40" cy="40" r="30" stroke="url(#lg)" strokeOpacity=".08" strokeWidth=".6" strokeDasharray="2 5" fill="none" />
      <circle className="nav-circle" cx="40" cy="40" r="23" stroke="url(#lg)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <line x1="57" y1="57" x2="68" y2="68" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="2" fill="url(#lg)" fillOpacity=".3" />
    </svg>
  );
}

// ─── Status Dot ────────────────────────────────────────────────────────────────
function StatusDot({ status }: { status: Status }) {
  const map = {
    ready: { dot: "#ffffff", shadow: "rgba(255,255,255,.5)", label: "Ready" },
    busy:  { dot: "#888", shadow: "rgba(150,150,150,.5)", label: "Building" },
    error: { dot: "#ff4444", shadow: "rgba(255,68,68,.4)", label: "Error" },
  };
  const s = map[status];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div className={status === "busy" ? "dot-busy" : ""} style={{
        width: 7, height: 7, borderRadius: "50%",
        background: s.dot, boxShadow: `0 0 7px ${s.shadow}`, flexShrink: 0,
      }} />
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: s.dot }}>{s.label}</span>
    </div>
  );
}

// ─── Template Gallery ─────────────────────────────────────────────────────────
function TemplateGallery({ onLoad }: { onLoad: (t: Template) => void }) {
  return (
    <div style={{
      position: "absolute", inset: 0, background: "#000", zIndex: 2,
      display: "flex", flexDirection: "column", overflow: "hidden",
    }} className="panel-enter-up">
      {/* Header */}
      <div style={{
        padding: "20px 24px 14px", borderBottom: "1px solid #111",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
      }}>
        <div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem",
            letterSpacing: 6, color: "#181818", lineHeight: 1,
          }}>STARTER TEMPLATES</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#555", marginTop: 4 }}>
            Click any template to load instantly, or describe your vision in the AI panel →
          </div>
        </div>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: 9, color: "#282828",
          border: "1px solid #1a1a1a", padding: "4px 10px", borderRadius: 6,
        }}>
          {TEMPLATES.length} templates
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "18px 24px 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
          gap: 14,
        }}>
          {TEMPLATES.map((t, idx) => (
            <div
              key={t.id}
              className="tmpl-card"
              onClick={() => onLoad(t)}
              style={{
                background: "#080808",
                border: "1px solid #161616",
                borderRadius: 12,
                overflow: "hidden",
                animationDelay: `${idx * 0.06}s`,
              }}
            >
              {/* Thumbnail */}
              <div style={{
                height: 100, borderBottom: "1px solid #111",
                background: "linear-gradient(135deg, #0a0a0a, #111)",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: "radial-gradient(circle at 40% 60%, rgba(80,80,200,.1), transparent 60%)",
                }} />
                {/* Wireframe preview */}
                <div style={{ width: "68%", display: "flex", flexDirection: "column", gap: 7, position: "relative" }}>
                  <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,.15)", width: "55%" }} />
                  <div style={{ height: 10, borderRadius: 3, background: "rgba(255,255,255,.06)", width: "100%" }} />
                  <div style={{ display: "flex", gap: 5 }}>
                    <div style={{ height: 5, borderRadius: 2, background: "rgba(255,255,255,.04)", flex: 1 }} />
                    <div style={{ height: 5, borderRadius: 2, background: "rgba(255,255,255,.04)", flex: 1 }} />
                  </div>
                  <div style={{ height: 18, borderRadius: 5, background: "rgba(80,80,240,.2)", width: "45%", marginTop: 3 }} />
                </div>
                {/* Load overlay */}
                <div style={{
                  position: "absolute", inset: 0, background: "rgba(0,0,0,.8)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: 0, transition: "opacity .2s",
                }}
                  className="tmpl-load-overlay"
                >
                  <Play size={18} style={{ color: "#fff" }} />
                </div>
              </div>
              {/* Info */}
              <div style={{ padding: "12px 13px 14px" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#c8c8c8", fontWeight: 600, marginBottom: 4 }}>
                  {t.name}
                </div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 10.5, color: "#444", lineHeight: 1.5, marginBottom: 9 }}>
                  {t.description}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {t.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 8.5, padding: "2px 6px", borderRadius: 3,
                      background: "#111", color: "#444",
                      border: "1px solid #1a1a1a",
                      fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: ".5px",
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main IDE ─────────────────────────────────────────────────────────────────
export default function IDE() {
  const [files, setFiles] = useState<ProjectFiles>({ html: "", css: "", js: "", json: "", ts: "", jsx: "", python: "" });
  const [activeTab, setActiveTab] = useState<FileType>("html");
  const [projectName, setProjectName] = useState("new-project");
  const [messages, setMessages] = useState<Message[]>([
    { role: "system", content: "Welcome to QWS Code X. Describe your website below, or load a starter template from the preview panel." },
  ]);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState<Status>("ready");
  const [mode, setMode] = useState<Mode>("build");
  const [cloneUrl, setCloneUrl] = useState("");
  const [viewportWidth, setViewportWidth] = useState("100%");
  const [genProgress, setGenProgress] = useState(0);
  const [hasPreview, setHasPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState(12.5);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [editorWidth, setEditorWidth] = useState(50);

  const previewRef = useRef<HTMLIFrameElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const prevBlobUrl = useRef<string>("");
  const splitRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; startW: number }>({ active: false, startX: 0, startW: 50 });

  const buildPreviewHtml = useCallback((f: ProjectFiles) => {
    const trimmed = f.html.trim().toLowerCase();
    const isFullDoc = trimmed.startsWith("<!doctype") || trimmed.startsWith("<html");
    if (isFullDoc) {
      let html = f.html;
      if (f.css && !html.includes("<style>")) {
        html = html.replace("</head>", `<style>\n${f.css}\n</style>\n</head>`);
      }
      if (f.js && !html.toLowerCase().includes("<script>") && !html.toLowerCase().includes("<script ")) {
        html = html.replace("</body>", `<script>\n${f.js}\n<\/script>\n</body>`);
      }
      return html;
    }
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${f.css}</style>
</head>
<body>
${f.html}
<script>${f.js}<\/script>
</body>
</html>`;
  }, []);

  const updatePreview = useCallback((f: ProjectFiles) => {
    const html = buildPreviewHtml(f);
    if (prevBlobUrl.current) URL.revokeObjectURL(prevBlobUrl.current);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    prevBlobUrl.current = url;
    if (previewRef.current) previewRef.current.src = url;
    setHasPreview(true);
  }, [buildPreviewHtml]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Drag-to-resize split ────────────────────────────────────────────────
  const onSplitMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.current.active || !splitRef.current) return;
    const rect = splitRef.current.getBoundingClientRect();
    const newW = Math.min(80, Math.max(20, ((e.clientX - rect.left) / rect.width) * 100));
    setEditorWidth(newW);
  }, []);
  const onSplitMouseUp = useCallback(() => {
    dragState.current.active = false;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    document.removeEventListener("mousemove", onSplitMouseMove);
    document.removeEventListener("mouseup", onSplitMouseUp);
  }, [onSplitMouseMove]);
  const onSplitMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    dragState.current = { active: true, startX: e.clientX, startW: editorWidth };
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", onSplitMouseMove);
    document.addEventListener("mouseup", onSplitMouseUp);
  };

  // Ripple effect helper
  const addRipple = (e: React.MouseEvent<HTMLElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const ripple = document.createElement("div");
    ripple.className = "ripple";
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  };

  const loadTemplate = useCallback((t: Template) => {
    const f: ProjectFiles = { html: t.html, css: t.css, js: t.js, json: t.json || "", ts: "", jsx: t.jsx || "", python: t.python || "" };
    setFiles(f);
    setProjectName(t.id);
    setActiveTab("html");
    updatePreview(f);
    setMessages(m => [...m,
      { role: "system", content: `Loaded "${t.name}" template. Refine it by describing changes below.` }
    ]);
    setSuggestions([
      "Add a dark/light mode toggle",
      "Make it fully responsive for mobile",
      "Add smooth scroll animations",
      "Change the color scheme to purple",
      "Add a contact form section",
    ]);
  }, [updatePreview]);

  const newChat = () => {
    setMessages([
      { role: "system", content: "New session started. Describe your website or load a template." },
    ]);
    setSuggestions([]);
    setPrompt("");
  };

  const parseAndUpdate = useCallback((text: string, setF: React.Dispatch<React.SetStateAction<ProjectFiles>>) => {
    const extract = (tag: string) => {
      const m = text.match(new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?:\\[\\/${tag}\\]|$)`, "i"));
      return m ? m[1].trim() : null;
    };
    const html = extract("HTML"), css = extract("CSS"), js = extract("JS");
    const json = extract("JSON"), ts = extract("TS"), name = extract("NAME");
    const react = extract("REACT"), python = extract("PYTHON");
    setF(prev => ({
      html:   html   !== null ? html   : prev.html,
      css:    css    !== null ? css    : prev.css,
      js:     js     !== null ? js     : prev.js,
      json:   json   !== null ? json   : prev.json,
      ts:     ts     !== null ? ts     : prev.ts,
      jsx:    react  !== null ? react  : prev.jsx,
      python: python !== null ? python : prev.python,
    }));
    if (name && name.length < 60) setProjectName(name);
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    const userPrompt = prompt.trim();
    setPrompt("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    setIsGenerating(true);
    setStatus("busy");
    setGenProgress(0);
    setSuggestions([]);
    setMessages(m => [...m, { role: "user", content: userPrompt }]);

    try {
      const isFollowUp = hasPreview && mode === "build";
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userPrompt, mode, cloneUrl,
          isFollowUp,
          currentHtml: files.html, currentCss: files.css, currentJs: files.js,
          currentJson: files.json, currentJsx: files.jsx, currentPython: files.python,
        }),
      });
      if (!resp.ok) throw new Error("Generation failed");
      const reader = resp.body?.getReader();
      if (!reader) throw new Error("No stream");

      const decoder = new TextDecoder();
      let fullText = "";
      let charsReceived = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const raw = decoder.decode(value);
        for (const line of raw.split("\n")) {
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.error) throw new Error(data.error);
            if (data.text) {
              fullText += data.text;
              charsReceived += data.text.length;
              setGenProgress(Math.min(90, (charsReceived / 8000) * 100));
              parseAndUpdate(fullText, setFiles);
            }
            if (data.done) setGenProgress(100);
          } catch {}
        }
      }

      const extract = (tag: string) => {
        const m = fullText.match(new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?:\\[\\/${tag}\\]|$)`, "i"));
        return m ? m[1].trim() : "";
      };
      const finalFiles: ProjectFiles = {
        html:   extract("HTML"),
        css:    extract("CSS"),
        js:     extract("JS"),
        json:   extract("JSON"),
        ts:     extract("TS"),
        jsx:    extract("REACT"),
        python: extract("PYTHON"),
      };
      const nameMatch = fullText.match(/\[NAME\]([\s\S]*?)(?:\[\/NAME\]|$)/i);
      if (nameMatch) setProjectName(nameMatch[1].trim());

      setFiles(finalFiles);
      updatePreview(finalFiles);

      // Generate context-aware suggestions per prompt
      const suggestPool: { rx: RegExp; s: string[] }[] = [
        { rx: /landing|hero|saas|startup/i, s: ["Add animated scroll sections","Add a pricing table","Add a testimonials carousel","Make the hero video background","Add floating particle effects","Add a sticky nav bar","Add a feature comparison table"] },
        { rx: /dashboard|admin|analytics|crm/i, s: ["Add a dark/light mode toggle","Add a data table with sorting","Add sparkline charts","Add a notification bell","Add a collapsible sidebar","Add a date range picker","Add a KPI summary row"] },
        { rx: /ecommerce|shop|store|cart|buy/i, s: ["Add a product grid with filters","Add a shopping cart drawer","Add product image zoom on hover","Add a quick-buy modal","Add sale badge overlays","Add a wishlist button","Add a checkout progress bar"] },
        { rx: /portfolio|showcase|gallery|creative/i, s: ["Add a project category filter","Add lightbox for images","Add a skills progress bar","Add a timeline section","Add hover flip cards","Add cursor follow effect","Add a case study detail page"] },
        { rx: /blog|article|news|magazine|post/i, s: ["Add a reading time indicator","Add a category tag filter","Add a newsletter signup form","Add related posts section","Add social share buttons","Add a table of contents","Add author card"] },
        { rx: /restaurant|food|cafe|menu|recipe/i, s: ["Add a menu with categories","Add an online booking form","Add a gallery of dishes","Add a review & rating section","Add opening hours display","Add a map embed","Add daily specials banner"] },
        { rx: /login|auth|signup|register|password/i, s: ["Add real-time form validation","Add a forgot password flow","Add social login buttons","Add a password strength meter","Add show/hide password toggle","Add a two-step verification UI","Add a CAPTCHA placeholder"] },
        { rx: /travel|hotel|booking|flight/i, s: ["Add a date range picker","Add a destinations photo grid","Add a price comparison table","Add a weather widget","Add an interactive map","Add a rating filter","Add a loyalty points display"] },
        { rx: /agency|studio|design|creative firm/i, s: ["Add a case studies grid","Add a team member cards","Add animated client logos bar","Add a process timeline","Add awards counter stats","Add a project brief form","Add a services pricing grid"] },
        { rx: /clone|copy|replica|inspired/i, s: ["Add another content section","Improve the typography scale","Add micro-animations","Make it fully mobile responsive","Add a sticky navigation","Add smooth page transitions","Add dark mode support"] },
        { rx: /music|audio|podcast|band/i, s: ["Add an audio player widget","Add an album grid","Add a tour dates list","Add a fan signup form","Add social feed embed","Add a lyrics accordion","Add a merchandise store section"] },
        { rx: /fitness|gym|health|workout/i, s: ["Add a class schedule table","Add a BMI calculator","Add trainer profile cards","Add a membership pricing grid","Add a progress tracker","Add a testimonials section","Add workout video gallery"] },
      ];
      const matched = suggestPool.find(p => p.rx.test(userPrompt));
      const pool = matched ? matched.s : ["Add CSS animations","Make it mobile responsive","Add a dark mode toggle","Add hover micro-interactions","Add a sticky navigation","Add smooth scroll behavior","Add a contact form"];
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      setSuggestions(shuffled.slice(0, 5));

      setMessages(m => [...m, {
        role: "assistant",
        content: `Multi-page site generated! ${finalFiles.python ? "Python/FastAPI backend included. " : ""}${finalFiles.jsx ? "React component included. " : ""}${finalFiles.json ? "JSON config included. " : ""}${finalFiles.ts ? "TypeScript types included. " : ""}Switch between file tabs to explore all languages.`,
      }]);
      setStatus("ready");
    } catch (err: any) {
      setStatus("error");
      setMessages(m => [...m, { role: "system", content: err.message || "Generation failed. Please try again." }]);
    }

    setIsGenerating(false);
    setTimeout(() => setGenProgress(0), 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleGenerate(); }
  };
  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
  };

  const activeCode = files[activeTab] || "";
  const VISIBLE_FILES: FileType[] = ["html", "css", "js", "json", "jsx", "python"] as FileType[];

  const doCopy = async (e: React.MouseEvent<HTMLElement>) => {
    addRipple(e);
    await navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const doDownload = (e: React.MouseEvent<HTMLElement>) => {
    addRipple(e);
    const blob = new Blob([buildPreviewHtml(files)], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `${projectName}.html`; a.click();
  };
  const doOpenTab = (e: React.MouseEvent<HTMLElement>) => {
    addRipple(e);
    const blob = new Blob([buildPreviewHtml(files)], { type: "text/html" });
    window.open(URL.createObjectURL(blob), "_blank");
  };
  const doReload = () => { if (hasPreview) updatePreview(files); };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="topbar-glow" style={{
      display: "flex", flexDirection: "column", height: "100vh",
      background: "#000", color: "#f0f0f0", fontFamily: "var(--font-sans)",
    }}>

      {/* ── Top Nav ──────────────────────────────────────────────────────── */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "0 16px", height: 50, background: "#070707",
        borderBottom: "1px solid #141414", flexShrink: 0,
      }} className="panel-enter-up">
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
          <LogoSVG />
          <div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 15, letterSpacing: "-.03em", lineHeight: 1, color: "#fff" }}>
              Quick<span style={{ fontWeight: 400, opacity: .4 }}>WebStack</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 7.5, letterSpacing: "3px", textTransform: "uppercase", color: "#333", marginTop: 2 }}>
              QWS Code X
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div style={{
          flex: 1, background: "#0e0e0e", border: "1px solid #1e1e1e", borderRadius: 7,
          padding: "5px 13px", fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#444",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <span style={{ color: "#333" }}>~/</span>
          <span style={{ color: "#888" }}>{projectName}</span>
          <ChevronRight size={10} style={{ color: "#333" }} />
          <span style={{ color: FILE_META[activeTab].color, opacity: .7 }}>{FILE_META[activeTab].label}</span>
        </div>

        {/* Nav actions */}
        <div style={{ display: "flex", gap: 7, flexShrink: 0 }}>
          <button
            className="btn-glow ripple-container"
            onClick={doDownload}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 7, fontSize: 10.5, cursor: "pointer",
              border: "1px solid #222", fontFamily: "var(--font-mono)", background: "#0a0a0a",
              color: "#666", letterSpacing: ".5px", textTransform: "uppercase",
            }}
          >
            <Download size={11} />
            Export
          </button>
          <button
            className="btn-glow ripple-container"
            onClick={doOpenTab}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 7, fontSize: 10.5, cursor: "pointer",
              border: "none", fontFamily: "var(--font-mono)",
              background: "#fff", color: "#000", letterSpacing: ".5px",
              textTransform: "uppercase", fontWeight: 700,
            }}
          >
            <ExternalLink size={11} />
            Open
          </button>
        </div>
      </div>

      {/* ── Workspace ──────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* ── Icon Sidebar ──────────────────────────────────────────────── */}
        <div style={{
          width: 52, background: "#070707", borderRight: "1px solid #141414",
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "10px 0", gap: 5, flexShrink: 0,
        }} className="panel-enter-left">
          {[
            { Icon: Layers2, title: "Explorer", active: true },
            { Icon: Search, title: "Search", active: false },
          ].map(({ Icon, title, active }, i) => (
            <div key={i} className={`sb-icon ${active ? "active" : ""}`} title={title}
              style={{ color: active ? "#d0d0d0" : "#383838" }}>
              <Icon size={16} />
            </div>
          ))}
          <div style={{ width: 24, height: 1, background: "#141414", margin: "3px 0" }} />
          <div className="sb-icon" title="Settings" style={{ color: "#2c2c2c", marginTop: "auto" }}>
            <Settings2 size={15} />
          </div>
        </div>

        {/* ── File Explorer Panel ───────────────────────────────────────── */}
        <div style={{
          width: 198, background: "#070707", borderRight: "1px solid #141414",
          display: "flex", flexDirection: "column", flexShrink: 0,
        }} className="panel-enter-left" style2={{ animationDelay: ".05s" }}>
          <div style={{
            padding: "10px 14px 8px", borderBottom: "1px solid #141414",
            fontFamily: "var(--font-mono)", fontSize: 9, fontWeight: 600,
            textTransform: "uppercase", letterSpacing: 2.5, color: "#383838",
          }}>Explorer</div>

          <div style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
            <div style={{
              padding: "8px 12px 4px",
              fontFamily: "var(--font-mono)", fontSize: 8.5,
              textTransform: "uppercase", letterSpacing: "1.5px", color: "#2c2c2c",
            }}>Project</div>

            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 12px 5px 10px",
              fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#383838",
            }}>
              <ChevronRight size={9} style={{ opacity: .5 }} />
              <span>{projectName}</span>
            </div>

            {VISIBLE_FILES.map(type => {
              const { label, color, Icon } = FILE_META[type];
              const isActive = activeTab === type;
              return (
                <div key={type}
                  className="file-item"
                  onClick={() => setActiveTab(type)}
                  style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "6px 10px 6px 20px", cursor: "pointer",
                    fontSize: 11, fontFamily: "var(--font-mono)",
                    borderLeft: `2px solid ${isActive ? "#fff" : "transparent"}`,
                    marginRight: 5, borderRadius: "0 6px 6px 0",
                    color: isActive ? "#d0d0d0" : "#484848",
                    background: isActive ? "rgba(255,255,255,.04)" : "transparent",
                  }}
                >
                  <Icon size={12} style={{ color: files[type] ? color : "#282828", flexShrink: 0 }} />
                  {label}
                  {(type === "ts" || type === "json") && (
                    <span style={{
                      marginLeft: "auto", fontSize: 7.5, color: "#282828",
                      fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: .5,
                    }}>view</span>
                  )}
                </div>
              );
            })}

            <div style={{
              padding: "10px 12px 4px 20px",
              fontFamily: "var(--font-mono)", fontSize: 7.5,
              color: "#222", textTransform: "uppercase", letterSpacing: 1,
            }}>AI-generated when needed</div>
          </div>

          {/* Footer */}
          <div style={{ padding: "10px 13px", borderTop: "1px solid #141414", display: "flex", flexDirection: "column", gap: 7 }}>
            {[
              { label: "Lines", value: String(activeCode.split("\n").length) },
              { label: "Model", value: "claude-sonnet" },
            ].map(r => (
              <div key={r.label} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                fontSize: 9.5, fontFamily: "var(--font-mono)",
              }}>
                <span style={{ color: "#333" }}>{r.label}</span>
                <span style={{ color: r.label === "Model" ? "#c0c0c0" : "#666" }}>{r.value}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "#333" }}>Status</span>
              <StatusDot status={status} />
            </div>
          </div>
        </div>

        {/* ── Editor + Preview ──────────────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>

          {/* Tabs bar */}
          <div style={{
            display: "flex", background: "#070707", borderBottom: "1px solid #141414",
            height: 38, overflowX: "auto", flexShrink: 0, scrollbarWidth: "none",
          }}>
            {VISIBLE_FILES.map(type => {
              const { label, color, Icon } = FILE_META[type];
              const isActive = activeTab === type;
              return (
                <div key={type} className={`editor-tab${isActive ? " active" : ""}`}
                  onClick={() => setActiveTab(type)}
                  style={{
                    color: isActive ? "#d0d0d0" : "#3e3e3e",
                    borderBottom: "none",
                    background: isActive ? "#000" : "transparent",
                  }}
                >
                  <div style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: files[type] ? color : (isActive ? "#fff" : "#282828"),
                    boxShadow: isActive && files[type] ? `0 0 6px ${color}99` : "none",
                    flexShrink: 0,
                  }} />
                  <Icon size={11} style={{ color: files[type] ? color : "inherit", opacity: .7, flexShrink: 0 }} />
                  {label}
                  <div className="tab-indicator" style={{ background: color }} />
                </div>
              );
            })}
          </div>

          {/* Split: Code + Preview */}
          <div ref={splitRef} style={{ display: "flex", flex: 1, overflow: "hidden" }}>

            {/* Code Editor */}
            <div style={{
              width: `${editorWidth}%`, display: "flex", flexDirection: "column",
              overflow: "hidden", background: "#000", flexShrink: 0,
            }}>
              {/* Editor toolbar */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "5px 12px", borderBottom: "1px solid #141414",
                background: "#080808", flexShrink: 0,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono)", fontSize: 10 }}>
                  <span style={{ color: "#444" }}>{FILE_META[activeTab].label}</span>
                  <span style={{
                    padding: "1px 7px", borderRadius: 4, fontSize: 8,
                    border: `1px solid ${FILE_META[activeTab].color}28`,
                    color: "#c0c0c0",
                    background: `${FILE_META[activeTab].color}0e`,
                  }}>
                    {FILE_META[activeTab].lang}
                  </span>
                  {(activeTab === "ts" || activeTab === "json") && (
                    <span style={{ fontSize: 8.5, color: "#333", fontStyle: "italic" }}>view-only</span>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  {/* Font size controls */}
                  <button className="icon-btn" onClick={() => setFontSize(s => Math.max(9, s - 1))} title="Decrease font size">
                    <ZoomOut size={11} />
                  </button>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "#333", minWidth: 22, textAlign: "center" }}>
                    {Math.round(fontSize)}
                  </span>
                  <button className="icon-btn" onClick={() => setFontSize(s => Math.min(20, s + 1))} title="Increase font size">
                    <ZoomIn size={11} />
                  </button>
                  <div style={{ width: 1, height: 16, background: "#1a1a1a" }} />
                  <button
                    className="icon-btn ripple-container"
                    onClick={doCopy}
                    title="Copy code"
                    style={{ width: "auto", padding: "0 10px", gap: 5, display: "flex", alignItems: "center" }}
                  >
                    {copied ? <Check size={11} style={{ color: "#4ade80" }} /> : <Copy size={11} />}
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, textTransform: "uppercase", letterSpacing: ".5px" }}>
                      {copied ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Code content */}
              <div style={{ flex: 1, overflow: "auto", background: "#000" }}>
                {activeCode ? (
                  <div style={{ display: "flex", minHeight: "100%" }}>
                    <div style={{
                      padding: "16px 10px", background: "#050505",
                      borderRight: "1px solid #111", color: "#222",
                      fontFamily: "var(--font-mono)", fontSize: fontSize - 1, lineHeight: 1.75,
                      userSelect: "none", minWidth: 44, textAlign: "right",
                      flexShrink: 0, whiteSpace: "pre",
                    }}>
                      {lineNumbers(activeCode)}
                    </div>
                    <pre style={{
                      flex: 1, padding: "16px 18px", fontFamily: "var(--font-mono)",
                      fontSize: fontSize, lineHeight: 1.75, color: "#909090",
                      whiteSpace: "pre", margin: 0, background: "transparent",
                      overflow: "visible", minWidth: 0,
                    }}
                      dangerouslySetInnerHTML={{ __html: highlight(activeCode, activeTab) }}
                    />
                  </div>
                ) : (
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    height: "100%", fontFamily: "var(--font-mono)", fontSize: 11, color: "#1e1e1e",
                  }}>
                    {isGenerating
                      ? <div className="cursor-blink" style={{ color: "#333" }}>Generating code</div>
                      : <span>// {FILE_META[activeTab].label} will appear here</span>
                    }
                  </div>
                )}
              </div>
            </div>

            {/* ── Drag Handle ────────────────────────────────────────────── */}
            <div
              onMouseDown={onSplitMouseDown}
              title="Drag to resize"
              style={{
                width: 5, flexShrink: 0, cursor: "col-resize", background: "transparent",
                position: "relative", zIndex: 20, display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <div style={{
                width: 1, height: "100%", background: "#141414", transition: "background .2s",
                position: "absolute",
              }} className="resize-handle-bar" />
              <div style={{
                width: 3, height: 32, borderRadius: 2, background: "#222",
                position: "relative", zIndex: 1, transition: "background .2s",
              }} className="resize-handle-grip" />
            </div>

            {/* Preview Panel */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              {/* Preview toolbar */}
              <div style={{
                display: "flex", alignItems: "center", gap: 7, padding: "5px 10px",
                borderBottom: "1px solid #141414", background: "#080808", flexShrink: 0,
              }}>
                <button className="icon-btn" onClick={doReload} title="Reload preview">
                  <RefreshCw size={11} />
                </button>
                <div style={{
                  flex: 1, background: "#0a0a0a",
                  border: `1px solid ${hasPreview ? "rgba(255,255,255,.14)" : "#1a1a1a"}`,
                  borderRadius: 6, padding: "4px 11px",
                  fontFamily: "var(--font-mono)", fontSize: 10,
                  color: hasPreview ? "#c0c0c0" : "#333",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  transition: "all .3s",
                }}>
                  {hasPreview ? `⬡ ${projectName}.local` : "⬡ waiting for generation..."}
                </div>
                {/* Viewport size buttons */}
                {[
                  { w: "375px", Icon: Smartphone, title: "Mobile" },
                  { w: "768px", Icon: Tablet,     title: "Tablet" },
                  { w: "100%",  Icon: Monitor,    title: "Desktop" },
                ].map(vp => (
                  <button key={vp.w} className="icon-btn" onClick={() => setViewportWidth(vp.w)} title={vp.title}
                    style={{
                      background: viewportWidth === vp.w ? "rgba(255,255,255,.06)" : "transparent",
                      borderColor: viewportWidth === vp.w ? "rgba(255,255,255,.18)" : "#1c1c1c",
                      color: viewportWidth === vp.w ? "#d0d0d0" : "#3a3a3a",
                    }}>
                    <vp.Icon size={12} />
                  </button>
                ))}
                {/* Open in new tab */}
                <div style={{ width: 1, height: 16, background: "#1c1c1c" }} />
                <button
                  className="icon-btn"
                  onClick={doOpenTab}
                  title="Open in new tab"
                  style={{
                    background: hasPreview ? "rgba(255,255,255,.05)" : "transparent",
                    borderColor: hasPreview ? "rgba(255,255,255,.15)" : "#1c1c1c",
                    color: hasPreview ? "#c0c0c0" : "#2e2e2e",
                  }}
                >
                  <ExternalLink size={11} />
                </button>
              </div>

              {/* Preview body */}
              <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
                {!hasPreview && <TemplateGallery onLoad={loadTemplate} />}

                {/* Generation overlay */}
                {isGenerating && (
                  <div style={{
                    position: "absolute", inset: 0, background: "rgba(0,0,0,.94)",
                    backdropFilter: "blur(10px)", zIndex: 10,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center", gap: 20,
                  }}>
                    <div style={{
                      width: 42, height: 42,
                      border: "2px solid #1a1a1a",
                      borderTopColor: "#fff", borderRightColor: "#666",
                      borderRadius: "50%", animation: "spin .7s linear infinite",
                    }} />
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#666",
                      letterSpacing: "2px", textTransform: "uppercase",
                    }}>
                      Building your site...
                    </div>
                    <div style={{ width: 180, height: 1, background: "#1a1a1a", borderRadius: 1, overflow: "hidden" }}>
                      <div className="gen-bar" style={{ height: "100%", width: `${genProgress}%`, transition: "width .4s ease" }} />
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "#2a2a2a" }}>
                      {genProgress < 30 ? "Initializing..." : genProgress < 60 ? "Writing HTML & CSS..." : genProgress < 85 ? "Adding JavaScript..." : "Finalizing..."}
                    </div>
                  </div>
                )}

                {/* Iframe */}
                <div style={{
                  position: "absolute", inset: 0, display: "flex",
                  alignItems: "flex-start", justifyContent: "center",
                  background: hasPreview ? "#141414" : "#000",
                }}>
                  <iframe
                    ref={previewRef}
                    style={{
                      width: viewportWidth, height: "100%",
                      border: "none", display: "block", background: "#fff",
                      transition: "width .3s cubic-bezier(.2,0,.1,1)",
                    }}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
                    title="Preview"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── AI Panel ──────────────────────────────────────────────────── */}
        <div style={{
          width: 330, display: "flex", flexDirection: "column",
          background: "#070707", borderLeft: "1px solid #141414",
          flexShrink: 0, position: "relative",
        }} className="panel-enter-right">

          {/* Animated top accent line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1,
            background: "linear-gradient(90deg, transparent, #2a2a2a, #555, #2a2a2a, transparent)",
            opacity: .8,
          }} />

          {/* AI Header */}
          <div style={{
            padding: "13px 15px", borderBottom: "1px solid #141414",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Sparkles size={16} className="sparkle-icon" style={{ color: "#666" }} />
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 17, letterSpacing: 3.5, lineHeight: 1, color: "#fff" }}>QWS Code X</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, color: "#333", letterSpacing: "1.5px", marginTop: 2.5 }}>Powered by Claude · QuickWebStack</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StatusDot status={status} />
              <button
                className="new-chat-btn icon-btn"
                onClick={newChat}
                title="New chat"
                style={{ width: 28, height: 28, borderRadius: 7 }}
              >
                <MessageSquarePlus size={13} />
              </button>
            </div>
          </div>

          {/* Mode Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid #141414" }}>
            {(["build", "clone", "edit"] as Mode[]).map(m => (
              <div key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: "8px 0", textAlign: "center",
                fontFamily: "var(--font-mono)", fontSize: 9.5, textTransform: "uppercase",
                letterSpacing: 1.2, cursor: "pointer",
                color: mode === m ? "#d0d0d0" : "#333",
                borderBottom: `2px solid ${mode === m ? "#fff" : "transparent"}`,
                background: mode === m ? "rgba(255,255,255,.025)" : "transparent",
                transition: "all .2s ease",
              }}>{m}</div>
            ))}
          </div>

          {/* Clone URL */}
          {mode === "clone" && (
            <div style={{ padding: 13, borderBottom: "1px solid #141414", display: "flex", flexDirection: "column", gap: 9 }} className="scale-enter">
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, textTransform: "uppercase", letterSpacing: "1.5px", color: "#444" }}>
                URL to Clone
              </div>
              <input type="url" value={cloneUrl} onChange={e => setCloneUrl(e.target.value)} placeholder="https://stripe.com"
                style={{
                  width: "100%", background: "#000", border: "1px solid #1e1e1e", borderRadius: 7,
                  padding: "8px 11px", fontFamily: "var(--font-mono)", fontSize: 10.5,
                  color: "#e0e0e0", outline: "none",
                }} />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Stripe", "Linear", "Vercel", "GitHub"].map(s => (
                  <button key={s} onClick={() => setCloneUrl(`https://${s.toLowerCase()}.com`)}
                    className="suggest-chip"
                    style={{
                      padding: "3px 9px", borderRadius: 4,
                      fontFamily: "var(--font-mono)", fontSize: 9, color: "#444",
                      cursor: "pointer", background: "transparent",
                    }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: 13, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((msg, i) => (
              <div key={i} className="msg-in" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 8.5, textTransform: "uppercase",
                  letterSpacing: "1.5px", color: msg.role === "assistant" ? "#777" : "#2c2c2c",
                  display: "flex", alignItems: "center", gap: 5,
                }}>
                  {msg.role === "assistant" && <Sparkles size={8} style={{ color: "#555" }} />}
                  {msg.role === "user" ? "You" : msg.role === "assistant" ? "QWS Code X" : "System"}
                </div>
                <div style={{
                  padding: "10px 13px",
                  borderRadius: msg.role === "user" ? "8px 8px 2px 8px" : "2px 8px 8px 8px",
                  fontSize: 12, lineHeight: 1.75, fontFamily: "var(--font-sans)",
                  background: msg.role === "user" ? "#0e0e0e" : msg.role === "system" ? "rgba(255,255,255,.015)" : "#000",
                  border: msg.role === "user" ? "1px solid #1a1a1a"
                    : msg.role === "system" ? "1px solid rgba(255,255,255,.04)"
                    : "1px solid rgba(255,255,255,.07)",
                  borderLeft: msg.role === "assistant" ? "2px solid rgba(255,255,255,.5)"
                    : msg.role === "system" ? "2px solid #222"
                    : undefined,
                  color: msg.role === "user" ? "#777" : msg.role === "system" ? "#444" : "#a0a0a0",
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {isGenerating && (
              <div className="msg-in" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, textTransform: "uppercase", letterSpacing: "1.5px", color: "#777", display: "flex", alignItems: "center", gap: 5 }}>
                  <Sparkles size={8} className="sparkle-icon" style={{ color: "#555" }} />
                  QWS Code X
                </div>
                <div className="cursor-blink" style={{
                  padding: "10px 13px", borderRadius: "2px 8px 8px 8px",
                  fontSize: 12, lineHeight: 1.75, fontFamily: "var(--font-sans)",
                  background: "#000", border: "1px solid rgba(255,255,255,.07)",
                  borderLeft: "2px solid rgba(255,255,255,.5)", color: "#a0a0a0",
                }}>Generating</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions + New Chat row */}
          {!isGenerating && suggestions.length > 0 && (
            <div style={{ padding: "10px 13px", borderTop: "1px solid #111" }} className="panel-enter-up">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: "#252525", textTransform: "uppercase", letterSpacing: 1.5, display: "flex", alignItems: "center", gap: 5 }}>
                  <Sparkles size={8} />
                  Suggestions
                </div>
                <button
                  onClick={newChat}
                  style={{
                    display: "flex", alignItems: "center", gap: 5,
                    padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                    background: "rgba(255,255,255,.03)", border: "1px solid #222",
                    fontFamily: "var(--font-mono)", fontSize: 8.5,
                    color: "#555", textTransform: "uppercase", letterSpacing: ".5px",
                    transition: "all .2s",
                  }}
                  title="Start a fresh project"
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#aaa"; (e.currentTarget as HTMLElement).style.borderColor = "#444"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#555"; (e.currentTarget as HTMLElement).style.borderColor = "#222"; }}
                >
                  <MessageSquarePlus size={9} />
                  New chat
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {suggestions.slice(0, 5).map(s => (
                  <button key={s}
                    className="suggest-chip"
                    onClick={() => setPrompt(s)}
                    style={{
                      width: "100%", textAlign: "left", padding: "7px 10px", borderRadius: 6,
                      background: "rgba(255,255,255,.02)",
                      fontFamily: "var(--font-sans)", fontSize: 11.5, color: "#555",
                      cursor: "pointer", display: "flex", alignItems: "center", gap: 7,
                    }}
                  >
                    <ChevronRight size={10} style={{ color: "#2a2a2a", flexShrink: 0 }} />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick prompt chips — shown on fresh load */}
          {!isGenerating && messages.length <= 2 && suggestions.length === 0 && (
            <div style={{ padding: "8px 13px 10px", borderTop: "1px solid #111" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: "#252525", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 7 }}>
                Quick start
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {[
                  "Dark SaaS landing page",
                  "3D product showcase",
                  "Glassmorphism dashboard",
                  "Pricing page",
                  "Login screen",
                  "Portfolio site",
                ].map(p => (
                  <button key={p}
                    className="suggest-chip"
                    onClick={() => setPrompt(p)}
                    style={{
                      padding: "4px 10px", borderRadius: 5, fontSize: 9.5,
                      background: "rgba(255,255,255,.02)",
                      color: "#484848", cursor: "pointer",
                      fontFamily: "var(--font-mono)",
                    }}
                  >{p}</button>
                ))}
              </div>
            </div>
          )}

          {/* Input area */}
          <div style={{ padding: 11, borderTop: "1px solid #141414", display: "flex", flexDirection: "column", gap: 9 }}>
            {/* Edit-mode banner */}
            {hasPreview && mode === "build" && !isGenerating && (
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "5px 9px", borderRadius: 6,
                background: "rgba(86,156,214,.07)", border: "1px solid rgba(86,156,214,.15)",
              }} className="panel-enter-up">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, color: "#569cd6", letterSpacing: ".5px" }}>
                  ✦ Editing existing site — only changed sections will update
                </span>
                <button
                  onClick={newChat}
                  style={{
                    fontFamily: "var(--font-mono)", fontSize: 8, color: "#444",
                    background: "none", border: "none", cursor: "pointer",
                    textDecoration: "underline", textDecorationColor: "#333", padding: 0,
                  }}
                  title="Start a fresh project"
                >New chat</button>
              </div>
            )}
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={handlePromptChange}
              onKeyDown={handleKeyDown}
              disabled={isGenerating}
              className="prompt-area"
              placeholder={
                hasPreview && mode === "build" ? "Describe what to change... (Enter to send)"
                : mode === "clone" ? "Describe what to clone or adjust..."
                : mode === "edit" ? "Describe what to change..."
                : "Describe your website... (Enter to send)"
              }
              rows={3}
              style={{
                width: "100%", background: "#000",
                border: "1px solid #1e1e1e",
                borderRadius: 9, color: "#e0e0e0",
                fontFamily: "var(--font-mono)", fontSize: 11,
                padding: "10px 12px", resize: "none", outline: "none",
                lineHeight: 1.65, minHeight: 70, maxHeight: 160,
                transition: "border-color .2s, box-shadow .2s",
                opacity: isGenerating ? .35 : 1,
              }}
              onFocus={e => { e.target.style.borderColor = "#333"; e.target.style.boxShadow = "0 0 0 1px #222"; }}
              onBlur={e => { e.target.style.borderColor = "#1e1e1e"; e.target.style.boxShadow = "none"; }}
            />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, color: "#1e1e1e" }}>
                ⏎ send · ⇧⏎ newline
              </span>
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="btn-glow ripple-container"
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "8px 18px",
                  background: isGenerating || !prompt.trim() ? "#111" : "#fff",
                  border: isGenerating || !prompt.trim() ? "1px solid #1a1a1a" : "none",
                  borderRadius: 8,
                  color: isGenerating || !prompt.trim() ? "#333" : "#000",
                  fontSize: 10.5, fontWeight: 700, cursor: isGenerating || !prompt.trim() ? "not-allowed" : "pointer",
                  fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: 1,
                  transition: "all .2s",
                  boxShadow: !isGenerating && prompt.trim() ? "0 0 20px rgba(255,255,255,.1)" : "none",
                }}
              >
                {isGenerating
                  ? <><div style={{ width: 10, height: 10, border: "1.5px solid #444", borderTopColor: "#888", borderRadius: "50%", animation: "spin .6s linear infinite" }} />Building...</>
                  : hasPreview && mode === "build"
                    ? <><SendHorizontal size={11} />Edit</>
                    : <><SendHorizontal size={11} />Build</>
                }
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* ── Status Bar ───────────────────────────────────────────────────── */}
      <div className={isGenerating ? "status-bar-busy" : ""} style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 23, padding: "0 14px", background: isGenerating ? undefined : "#060606",
        borderTop: "1px solid #111",
        fontFamily: "var(--font-mono)", fontSize: 9.5, color: "#333", flexShrink: 0,
        transition: "background .3s",
      }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ color: "#2a2a2a" }}>QWS Code X</span>
          <span style={{ color: "#1a1a1a" }}>·</span>
          <span style={{ color: FILE_META[activeTab].color, opacity: .5 }}>{FILE_META[activeTab].lang}</span>
          {activeCode && (
            <>
              <span style={{ color: "#1a1a1a" }}>·</span>
              <span>{activeCode.split("\n").length} lines</span>
            </>
          )}
        </div>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ color: hasPreview ? "#aaa" : "#333" }}>
            {hasPreview ? `${projectName}.local` : "No preview"}
          </span>
          <span style={{ color: "#2a2a2a" }}>claude-sonnet-4-6</span>
        </div>
      </div>

    </div>
  );
}
