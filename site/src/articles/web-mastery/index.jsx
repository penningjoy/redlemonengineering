import { useEffect, useRef, useState } from 'react';
import { 
  Network, 
  Layout, 
  Cpu, 
  Database, 
  Activity, 
  Terminal,
  Zap,
  Box,
  Layers,
  Clock,
  Trash2,
  ChevronRight,
  CheckCircle,
  BookOpen,
  AlertTriangle,
  Coffee,
  Wrench,
  Eye,
  Maximize,
  Send,
  ZapOff,
  HardDrive,
  Radio,
  Video,
  Server,
  Binary,
  Truck,
  FileJson,
  Code2,
  GitMerge,
  GitPullRequest,
  Hourglass,
  ArrowRight,
  Blocks,
  MessageSquare,
  List,
  RefreshCw,
  Puzzle,
  DownloadCloud,
  FileCode,
  Globe,
  ShieldAlert,
  Lock,
  Cloud,
  ShieldCheck,
  AlertOctagon,
  Menu,
  X,
  Sun,
  Moon
} from 'lucide-react';
import { RedLemonMark, RedLemonWordmark } from '../../components/RedLemonLogo';
import { themes, useThemePreference } from '../../theme';

const chapters = [
  { id: 'prelude', title: 'The Prelude: Beyond Abstractions', icon: Coffee },
  { id: 'network', title: 'The Logistics: Network & Delivery', icon: Network },
  { id: 'webapi', title: 'The Supply Chain: Web API Perf', icon: Server },
  { id: 'edge', title: 'The Frontier: Edge Computing', icon: Globe },
  { id: 'render', title: 'The Assembly Line: Rendering', icon: Layout },
  { id: 'v8', title: 'The Brain: V8 & The Event Loop', icon: Cpu },
  { id: 'wasm', title: 'The Heavy Machinery: Wasm', icon: Binary },
  { id: 'apis', title: 'The Toolkit: Native Browser APIs', icon: Wrench },
  { id: 'mfe', title: 'The Grid: Micro-Frontends', icon: Blocks },
  { id: 'resiliency', title: 'The Shield: Resiliency', icon: ShieldAlert },
  { id: 'realtime', title: 'The Pulse: Real-time Protocols', icon: Activity },
  { id: 'security', title: 'The Vault: Extreme Security', icon: Lock },
  { id: 'memory', title: 'The Janitor: Garbage Collection', icon: Trash2 },
  { id: 'checklist', title: 'The Audit: Deep Review', icon: CheckCircle },
  { id: 'glossary', title: 'The Lexicon: Glossary & Sketches', icon: BookOpen },
];

const chapterIds = new Set(chapters.map((chapter) => chapter.id));
const defaultChapterId = 'prelude';
const courseSlug = 'webmastery';

function normalizeChapterId(hashValue) {
  const normalizedHash = hashValue.replace(/^#\/?/, '').trim().replace(/\/+$/, '');
  const [section, chapterId] = normalizedHash.split('/');

  if (section !== courseSlug) {
    return defaultChapterId;
  }

  return chapterIds.has(chapterId) ? chapterId : defaultChapterId;
}

function buildChapterHash(chapterId) {
  return `#/${courseSlug}/${chapterId}`;
}

function getChapterById(chapterId) {
  return chapters.find((chapter) => chapter.id === chapterId) ?? chapters[0];
}

function useChapterRoute() {
  const [activeChapter, setActiveChapter] = useState(() => {
    if (typeof window === 'undefined') {
      return defaultChapterId;
    }

    return normalizeChapterId(window.location.hash);
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const applyHashRoute = () => {
      setActiveChapter(normalizeChapterId(window.location.hash));
    };

    if (!window.location.hash || normalizeChapterId(window.location.hash) === defaultChapterId) {
      const normalizedHash = window.location.hash.replace(/^#\/?/, '').trim().replace(/\/+$/, '');
      const isExactDefault = normalizedHash === `${courseSlug}/${defaultChapterId}`;

      if (!isExactDefault) {
        window.location.hash = buildChapterHash(defaultChapterId);
      }
    }

    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);

    return () => window.removeEventListener('hashchange', applyHashRoute);
  }, []);

  const navigateToChapter = (chapterId) => {
    if (typeof window === 'undefined') {
      setActiveChapter(chapterId);
      return;
    }

    const nextHash = buildChapterHash(chapterId);

    if (window.location.hash === nextHash) {
      setActiveChapter(chapterId);
      return;
    }

    window.location.hash = nextHash;
  };

  return { activeChapter, navigateToChapter };
}

function useTimeoutManager() {
  const timeoutsRef = useRef([]);

  const clearAll = () => {
    timeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
    timeoutsRef.current = [];
  };

  useEffect(() => clearAll, []);

  const schedule = (callback, delay) => {
    const timeoutId = setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter((activeId) => activeId !== timeoutId);
      callback();
    }, delay);

    timeoutsRef.current.push(timeoutId);
    return timeoutId;
  };

  const wait = (delay) =>
    new Promise((resolve) => {
      schedule(resolve, delay);
    });

  return { clearAll, schedule, wait };
}

function renderChapter(chapterId) {
  switch (chapterId) {
    case 'network':
      return <NetworkChapter />;
    case 'webapi':
      return <WebApiChapter />;
    case 'edge':
      return <EdgeChapter />;
    case 'render':
      return <RenderChapter />;
    case 'v8':
      return <V8Chapter />;
    case 'wasm':
      return <WasmChapter />;
    case 'apis':
      return <BrowserAPIsChapter />;
    case 'mfe':
      return <MfeChapter />;
    case 'resiliency':
      return <ResiliencyChapter />;
    case 'realtime':
      return <RealtimeChapter />;
    case 'security':
      return <SecurityChapter />;
    case 'memory':
      return <MemoryChapter />;
    case 'checklist':
      return <ChecklistChapter />;
    case 'glossary':
      return <GlossaryChapter />;
    case 'prelude':
    default:
      return <PreludeChapter />;
  }
}

export default function WebMasteryArticle() {
  const { activeChapter, navigateToChapter } = useChapterRoute();
  const { resolvedTheme, setTheme } = useThemePreference();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCourseExpanded, setIsCourseExpanded] = useState(true);
  const activeChapterMeta = getChapterById(activeChapter);
  const quickLinks = [
    { id: 'prelude', label: 'Start at the Prelude' },
    { id: 'glossary', label: 'Browse the Glossary' },
    { id: 'checklist', label: 'Open the Deep Review' },
  ];

  useEffect(() => {
    document.title = `${activeChapterMeta.title} | Web Mastery | Red Lemon Engineering`;
  }, [activeChapterMeta]);

  const handleChapterSelect = (chapterId) => {
    setIsMobileNavOpen(false);
    navigateToChapter(chapterId);
  };

  return (
    <div className="webmastery-theme min-h-screen wm-text font-sans lg:h-screen lg:overflow-hidden">
      <header className="wm-shell-chrome sticky top-0 z-30 border-b backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            <RedLemonWordmark subtitle="Interactive Lessons in Software Engineering and Computer Science" />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle activeTheme={resolvedTheme} onChange={setTheme} compact />
            <button
              type="button"
              onClick={() => setIsMobileNavOpen((open) => !open)}
              className="wm-surface rounded-lg border p-2 wm-text"
              aria-expanded={isMobileNavOpen}
              aria-controls="chapter-nav"
              aria-label={isMobileNavOpen ? 'Close chapter navigation' : 'Open chapter navigation'}
            >
              {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-screen w-full flex-col lg:h-screen lg:min-h-0 lg:flex-row">
        <nav
          id="chapter-nav"
          className={`${isMobileNavOpen ? 'block' : 'hidden'} wm-surface border-b lg:block lg:h-screen lg:w-72 lg:flex-shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:hover-scrollbar`}
        >
          <div className="hidden border-b p-6 lg:block">
            <RedLemonWordmark subtitle="Interactive Lessons in Software Engineering and Computer Science" />
          </div>

          <div className="max-h-[40vh] overflow-y-auto py-2 no-scrollbar lg:max-h-none lg:py-4 lg:hover-scrollbar">
            <div className="px-4 pb-2 pt-1 lg:px-6">
              <button
                type="button"
                onClick={() => setIsCourseExpanded((expanded) => !expanded)}
                aria-expanded={isCourseExpanded}
                className="wm-surface-soft flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 ring-1 ring-red-400/20">
                  <RedLemonMark className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="wm-heading text-sm font-semibold">Web Mastery</div>
                  <div className="wm-subtle text-[11px] uppercase tracking-[0.18em]">Article Collection</div>
                </div>
                <ChevronRight
                  size={18}
                  className={`wm-subtle ml-auto shrink-0 transition-transform ${isCourseExpanded ? 'rotate-90' : 'rotate-0'}`}
                />
              </button>
            </div>

            <div className={`${isCourseExpanded ? 'block' : 'hidden'} px-2 lg:px-3`}>
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleChapterSelect(chapter.id)}
                  aria-current={activeChapter === chapter.id ? 'page' : undefined}
                  className={`ml-3 w-[calc(100%-0.75rem)] rounded-r-xl border-l-2 px-5 py-3 text-left transition-colors ${
                    activeChapter === chapter.id
                      ? 'border-blue-500 bg-blue-900/20 text-blue-300'
                      : 'border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <chapter.icon size={18} />
                    <span className="text-sm font-medium">{chapter.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="wm-surface border-t p-4 text-xs wm-subtle">
            <div>Interactive browser and systems diagrams built into each chapter.</div>
          </div>
        </nav>

        <main className="min-w-0 flex-1 lg:flex lg:h-screen lg:min-h-0 lg:flex-col lg:overflow-hidden">
          <div className="wm-shell-chrome border-b px-4 py-5 backdrop-blur sm:px-6 lg:px-8 lg:flex-shrink-0">
            <div className="wm-subtle text-xs uppercase tracking-[0.2em]">WebMastery</div>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <RedLemonMark className="h-10 w-10" />
                  <h2 className="wm-heading text-2xl font-bold sm:text-3xl">{activeChapterMeta.title}</h2>
                </div>
                <p className="wm-muted mt-2 max-w-2xl text-sm">
                  Interactive lessons in software engineering and computer science, grounded in how the web actually works beneath the framework layer.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 sm:items-end">
                <ThemeToggle activeTheme={resolvedTheme} onChange={setTheme} />
                <div className="wm-subtle text-xs">Shareable chapter URL: `{buildChapterHash(activeChapter)}`</div>
              </div>
            </div>
          </div>

          <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overflow-x-hidden lg:hover-scrollbar">
            <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
              {renderChapter(activeChapter)}
            </div>

            <footer className="wm-shell-chrome border-t px-4 py-10 sm:px-6 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
                <div>
                  <RedLemonWordmark subtitle="Interactive Lessons in Software Engineering and Computer Science" />
                  <p className="wm-muted mt-4 max-w-xl text-sm leading-6">
                    Web Mastery is designed as a deep learning track through network delivery, browser internals,
                    rendering, APIs, security, and architecture. The goal is clarity, not gatekeeping.
                  </p>
                </div>

                <div>
                  <h3 className="wm-subtle text-xs font-semibold uppercase tracking-[0.2em]">Explore</h3>
                  <div className="mt-4 flex flex-col gap-2">
                    {quickLinks.map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleChapterSelect(link.id)}
                        className="wm-surface rounded-lg border px-4 py-3 text-left text-sm wm-text transition hover:opacity-95"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="wm-subtle text-xs font-semibold uppercase tracking-[0.2em]">Current Lesson</h3>
                  <div className="wm-surface mt-4 rounded-xl border p-4">
                    <div className="wm-heading text-sm font-semibold">{activeChapterMeta.title}</div>
                    <p className="wm-muted mt-2 text-sm leading-6">
                      Share or bookmark this lesson using its hierarchical URL.
                    </p>
                    <div className="wm-code-surface mt-4 rounded-lg border px-3 py-2 font-mono text-xs text-blue-300">
                      {buildChapterHash(activeChapter)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="wm-subtle mt-8 flex flex-col gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
                <div>Red Lemon Engineering</div>
                <div>Interactive Lessons in Software Engineering and Computer Science</div>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function ThemeToggle({ activeTheme, onChange, compact = false }) {
  return (
    <div className="wm-theme-toggle" role="group" aria-label="Theme switcher">
      {themes.map((theme) => {
        const isActive = activeTheme === theme.id;
        const Icon = theme.id === 'dark' ? Moon : Sun;

        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onChange(theme.id)}
            className="wm-theme-toggle-button"
            data-active={isActive}
            aria-pressed={isActive}
            title={`Use ${theme.label.toLowerCase()} theme`}
          >
            <Icon size={14} />
            {!compact ? <span className="wm-theme-toggle-label">{theme.label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// CHAPTER 0: THE PRELUDE
// ==========================================
function PreludeChapter() {
  return (
    <div className="max-w-4xl mx-auto pb-20 mt-10">
      <div className="text-center mb-16">
        <Coffee className="w-16 h-16 text-blue-500 mx-auto mb-6 opacity-80" />
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-6">
          Welcome to the Other Side of the Abstraction.
        </h1>
        <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
          A deep guide to mastering the mechanics, physics, and hidden logistics of the modern web platform.
        </p>
      </div>

      <div className="prose prose-invert prose-lg max-w-none text-slate-300 space-y-8">
        <p className="first-letter:text-7xl first-letter:font-bold first-letter:text-white first-letter:mr-3 first-letter:float-left">
          For years, your job was to build rooms. You learned the tools, mastered frameworks like React or Angular, conquered state management, and delivered features at lightning speed. You were a carpenter of the web, and you were exceptional at it.
        </p>
        
        <p>
          But eventually, every abstraction leaks. The application slows down. The memory swells. The interactions stutter, and the users complain. The framework—the very tool that made you fast—can no longer save you, because the framework is just JavaScript, and JavaScript is bound by the laws of the environment it runs in.
        </p>

        <div className="bg-slate-900 border-l-4 border-blue-500 p-6 rounded-r-lg my-8 shadow-xl">
          <h3 className="text-white font-bold text-xl mt-0 mb-3">The Paradigm Shift</h3>
          <p className="mb-0 text-slate-300 text-base">
            Once you want to go deeper, building pages is not enough. You start engineering the whole skyscraper. To do that, you cannot just look at the blueprints. You must understand the chemical properties of the concrete, the aerodynamics of the wind, and the stress limits of the steel. 
          </p>
        </div>

        <p>
          Your medium is no longer just a "web page." Your medium is the <strong>Browser</strong>—a phenomenally complex, multi-process operating system disguised as a window. Your medium is the <strong>Network</strong>—a chaotic, unpredictable ocean of fiber optic cables bouncing light across the globe. 
        </p>

        <p>
          This guide is your new map. We are going to strip away the frameworks and look at the raw metal. We will watch how a single click traverses the globe, triggers the V8 JavaScript engine, rips through the critical rendering path, and paints a pixel onto a glass screen in under 16 milliseconds.
        </p>

        <p className="text-xl text-center font-semibold text-blue-400 mt-12 pb-8 border-b border-slate-800">
          Grab a coffee. Let's master the web.
        </p>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER 1: NETWORK
// ==========================================
function NetworkChapter() {
  const [step, setStep] = useState(0);

  const steps = [
    { 
      label: "DNS Lookup", color: "bg-teal-500", width: "16.6667%", 
      desc: "Finding the IP address. The phonebook of the web.",
      insight: <span>The browser's Background Networking thread does this asynchronously. Use <code>&lt;link rel="dns-prefetch"&gt;</code> to save 20-120ms on 3rd-party domains. For critical domains needed immediately, use <code>&lt;link rel="preconnect"&gt;</code> to pre-warm the entire TCP/TLS tunnel.</span>
    },
    { 
      label: "TCP Handshake", color: "bg-orange-500", width: "16.6667%", 
      desc: "SYN, SYN-ACK, ACK. Establishing the connection.",
      insight: <span>Requires a full Round Trip Time (RTT) bounded by the speed of light. This is exactly why CDNs are mandatory for scale—putting the server geographically closer to the user drastically shortens the TCP road.</span>
    },
    { 
      label: "TLS Negotiation", color: "bg-purple-500", width: "25%", 
      desc: "Exchanging keys. Creating a secure tunnel.",
      insight: <span>Historically added 2 extra RTTs. TLS 1.3 optimizes this down to 1 RTT, and can even achieve 0-RTT for recently visited servers by remembering prior session keys.</span>
    },
    { 
      label: "TTFB (Waiting)", color: "bg-green-500", width: "25%", 
      desc: "Time To First Byte. The server is thinking...",
      insight: <span>A high TTFB (&gt;500ms) means frontend optimizations are useless—the browser is starving. This indicates backend bottlenecks: slow DB queries, missing Redis caching, or overloaded servers.</span>
    },
    { 
      label: "Content Download", color: "bg-blue-500", width: "16.6667%", 
      desc: "Streaming the actual HTML payload.",
      insight: <span>Payload size and compression (Gzip/Brotli) matter heavily here. A 2MB uncompressed JS bundle blocks the pipeline far longer than a 200KB compressed one, especially on 3G networks.</span>
    }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Logistics: Network & Delivery</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          Welcome to the deep end. To master scale, you first need to master the microscopic. 
          Before a single pixel is painted, a brutal logistical war is waged across fiber optic cables.
        </p>
        <p>
          Think of a URL request like ordering a custom sports car from a factory in another country. 
          First, you need the factory's address (<strong>DNS</strong>). Then, you need to establish a dedicated shipping lane (<strong>TCP</strong>). 
          Because you are sending sensitive blueprints, you build a secure, armored tunnel (<strong>TLS</strong>). 
          Only then do you send the order and wait for the parts to arrive (<strong>TTFB & Download</strong>).
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 shadow-2xl">
        <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <GlobeIcon /> The Anatomy of a Request
          </h3>
          <button 
            onClick={() => setStep((s) => (s < steps.length ? s + 1 : 0))}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded transition"
          >
            {step === steps.length ? "Reset Request" : "Advance Pipeline"}
          </button>
        </div>

        <div className="relative h-12 bg-slate-800 rounded-lg overflow-hidden flex mb-4">
          {steps.map((s, i) => (
            <div 
              key={i} 
              className={`h-full ${s.color} transition-all duration-500 flex items-center justify-center text-xs font-bold text-white overflow-hidden whitespace-nowrap`}
              style={{ width: step > i ? s.width : '0%', opacity: step > i ? 1 : 0 }}
            >
              {step > i && s.label}
            </div>
          ))}
        </div>

        <div className="min-h-[100px] flex flex-col gap-2">
          <div className="text-sm text-slate-400 italic">
            {step > 0 ? steps[step - 1].desc : "Click 'Advance Pipeline' to trace a request."}
          </div>
          {step > 0 && steps[step - 1].insight && (
            <div className="bg-blue-900/20 border border-blue-800/50 rounded p-3 text-xs text-blue-300 transition-opacity duration-300">
              <strong className="text-blue-400 flex items-center gap-1 mb-1">
                <Zap size={14} /> Deep Dive: {steps[step - 1].label}
              </strong>
              {steps[step - 1].insight}
            </div>
          )}
        </div>
      </div>

      <DevToolsWindow tab="Network">
        <div className="p-4 font-mono text-xs">
          <div className="grid grid-cols-12 text-slate-500 mb-2 border-b border-slate-700 pb-2">
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-5">Waterfall</div>
          </div>
          <WaterfallRow name="document.html" type="document" step={step} maxStep={5} delays={[10, 15, 25, 40, 10]} />
          <WaterfallRow name="styles.css" type="stylesheet" step={step} maxStep={5} offset={45} delays={[0, 0, 0, 20, 15]} />
          <WaterfallRow name="app.js" type="script" step={step} maxStep={5} offset={45} delays={[0, 0, 0, 30, 25]} />
          
          <div className="mt-6 bg-slate-800/50 p-3 rounded border border-slate-700">
            <h4 className="text-blue-400 font-bold mb-1 flex items-center gap-2">
              <Terminal size={14}/> Engineering Insights:
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-300">
              <li><strong>HTTP/2 & HTTP/3:</strong> See how `styles.css` and `app.js` download concurrently? HTTP/2 multiplexing allows multiple streams over a single TCP connection. HTTP/3 (QUIC) drops TCP entirely to fix Head-of-Line blocking over UDP.</li>
              <li><strong>Connection Reuse:</strong> Notice `styles.css` skips DNS/TCP/TLS? That's Keep-Alive. The tunnel is already built.</li>
              <li><strong>Stalled Time:</strong> If you see a long gray bar before DNS in DevTools, the browser is queuing the request (often due to HTTP/1.1 6-connection limits, or disk cache allocation).</li>
            </ul>
          </div>
        </div>
      </DevToolsWindow>
    </div>
  );
}

function WaterfallRow({ name, type, step, maxStep, offset = 0, delays }) {
  if (step === 0) return null;
  const colors = ['bg-teal-500', 'bg-orange-500', 'bg-purple-500', 'bg-green-500', 'bg-blue-500'];
  return (
    <div className="grid grid-cols-12 py-1 border-b border-slate-800/50 items-center hover:bg-slate-800/30">
      <div className="col-span-3 text-slate-300 truncate pr-2">{name}</div>
      <div className="col-span-2 text-green-400">200 OK</div>
      <div className="col-span-2 text-slate-500">{type}</div>
      <div className="col-span-5 flex h-3 bg-slate-900 rounded-sm relative">
        <div style={{ width: `${offset}%` }} className="h-full"></div>
        {delays.map((d, i) => (
          (step > i || (offset > 0 && step >= maxStep)) && d > 0 && (
            <div key={i} style={{ width: `${d}%` }} className={`h-full ${colors[i]} opacity-80 border-r border-slate-900`}></div>
          )
        ))}
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: WEB API PERFORMANCE
// ==========================================
function WebApiChapter() {
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const { clearAll, wait } = useTimeoutManager();

  const runSimulation = async (type) => {
    if (running) return;
    clearAll();
    setRunning(true);
    setLogs([]);

    if (type === 'naive') {
      setLogs(l => [...l, { msg: "GET /api/users (Fetching 5 Users)", color: "text-blue-400" }]);
      await wait(400);
      for (let i = 1; i <= 5; i++) {
        setLogs(l => [...l, { msg: `  ↳ GET /api/posts?userId=${i} (N+1 Query!)`, color: "text-red-400" }]);
        await wait(300);
      }
      setLogs(l => [...l, { msg: "Done. Total DB Trips: 6", color: "text-white" }]);
    } else {
      setLogs(l => [...l, { msg: "GET /api/users (Fetching 5 Users)", color: "text-blue-400" }]);
      await wait(400);
      setLogs(l => [...l, { msg: `  ↳ GET /api/posts?userIds=1,2,3,4,5 (DataLoader Batching)`, color: "text-green-400" }]);
      await wait(400);
      setLogs(l => [...l, { msg: "Done. Total DB Trips: 2", color: "text-white" }]);
    }
    setRunning(false);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Supply Chain: Web API Performance</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          Before the network can even deliver the bytes, the Backend-for-Frontend (Node.js/Next.js) must gather the data. 
          If your API is slow, your React performance is entirely irrelevant. The browser is just staring at a blank screen waiting for TTFB.
        </p>
        <p>
          To build fast software, you need to look at APIs through the lens of <strong>algorithmic efficiency and network round-trips</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* N+1 Simulator & Sketch */}
        <div className="bg-slate-900 rounded-xl border border-slate-700 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <Database size={18} className="text-red-400" /> The N+1 Problem
          </h3>
          <p className="text-sm text-slate-400 mb-6">
            The most common ORM/GraphQL trap. Fetching 50 items (1 query), then looping through them to fetch relations (+50 queries). Death by 1,000 cuts.
          </p>

          <div className="flex gap-2 mb-4">
            <button 
              onClick={() => runSimulation('naive')} disabled={running}
              className="flex-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-red-500/50 rounded text-sm font-bold text-red-400 transition"
            >
              Simulate Naive (N+1)
            </button>
            <button 
              onClick={() => runSimulation('dataloader')} disabled={running}
              className="flex-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-green-500/50 rounded text-sm font-bold text-green-400 transition"
            >
              Simulate Batched
            </button>
          </div>

          <div className="bg-slate-950 rounded border border-slate-800 p-3 font-mono text-xs overflow-y-auto h-32 mb-4">
             {logs.map((log, i) => <div key={i} className={`mb-1 ${log.color}`}>{log.msg}</div>)}
             {running && <div className="text-slate-500 animate-pulse mt-2">Executing query...</div>}
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs mt-auto">
            <div className="text-slate-500 mb-2 font-mono uppercase font-bold text-[10px]">Architecture Sketch: Dataloader Batching</div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col items-center gap-1">
                <Server size={24} className="text-blue-400" />
                <span className="text-[10px] text-slate-400">Node API</span>
              </div>
              <div className="flex-1 flex flex-col px-4 gap-2">
                <div className="flex items-center justify-between text-red-400 opacity-50 relative group">
                  <span className="text-[10px] absolute -top-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-900 p-1 rounded border border-slate-700">N+1 Back-and-Forth</span>
                  <div className="h-[1px] bg-red-500/50 w-full flex flex-col gap-[2px] py-2">
                    <div className="h-[1px] w-full bg-red-500/50 relative"><ArrowRight size={10} className="absolute right-0 -top-1" /></div>
                    <div className="h-[1px] w-full bg-red-500/50 relative"><ArrowRight size={10} className="absolute right-0 -top-1" /></div>
                    <div className="h-[1px] w-full bg-red-500/50 relative"><ArrowRight size={10} className="absolute right-0 -top-1" /></div>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-green-400 font-mono mb-1 bg-green-900/20 px-2 py-0.5 rounded border border-green-800/50">WHERE id IN (1..50)</span>
                  <div className="h-[2px] bg-green-500 w-full relative shadow-[0_0_8px_green]">
                    <ArrowRight size={14} className="absolute right-0 -top-1.5 text-green-400" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Database size={24} className="text-slate-300" />
                <span className="text-[10px] text-slate-400">Postgres</span>
              </div>
            </div>
          </div>
        </div>

        {/* JSON Serialization Warning */}
        <div className="bg-slate-900 rounded-xl border border-slate-700 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <FileJson size={18} className="text-yellow-400" /> The Silent Thread Killer
          </h3>
          <p className="text-sm text-slate-400 mb-4">
            If you use Node.js as your BFF, remember: <strong>JavaScript is single-threaded.</strong>
          </p>
          <div className="bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-r mb-4">
            <p className="text-sm text-yellow-300 font-medium mb-1">
              `JSON.stringify()` is fully synchronous.
            </p>
            <p className="text-xs text-yellow-100/70">
              Returning a 10MB array from the DB? When Express calls `res.json(data)`, V8 halts the entire server to serialize it. For ~100ms, your server cannot accept new requests.
            </p>
          </div>

          <h4 className="text-white font-bold text-sm mb-2">Better Patterns:</h4>
          <ul className="text-xs text-slate-300 space-y-1 list-disc pl-4 mb-4">
            <li><strong>Cursor Pagination:</strong> Prefer keyset (`?after=123`) over offset pagination.</li>
            <li><strong>JSON Streaming:</strong> Pipe DB streams directly to HTTP.</li>
          </ul>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs mt-auto">
             <div className="text-slate-500 mb-3 font-mono uppercase font-bold text-[10px]">Architecture Sketch: The Thread Jam</div>
             <div className="relative w-full h-16 border border-slate-700 bg-slate-900/50 rounded flex items-center px-2">
                <div className="absolute -top-2.5 left-2 bg-slate-950 px-1 text-[10px] text-slate-400">Node Main Thread</div>
                <div className="flex flex-col gap-1 w-1/4 z-10">
                  <div className="bg-blue-500/20 border border-blue-500/50 text-blue-300 text-[8px] px-1 rounded animate-pulse">Req B (Blocked)</div>
                  <div className="bg-blue-500/20 border border-blue-500/50 text-blue-300 text-[8px] px-1 rounded animate-pulse delay-75">Health Check (Blocked)</div>
                  <div className="bg-blue-500/20 border border-blue-500/50 text-blue-300 text-[8px] px-1 rounded animate-pulse delay-150">Req C (Blocked)</div>
                </div>
                <div className="w-1/2 h-10 bg-red-900/50 border-2 border-red-500 rounded flex flex-col items-center justify-center text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.2)] ml-2">
                  <span className="font-bold text-[10px]">JSON.stringify()</span>
                  <span className="text-[8px] opacity-75">Processing 10MB Array...</span>
                </div>
                <div className="flex-1 h-full flex items-center justify-center opacity-30">
                  <span className="text-[10px] text-slate-500">Idle...</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: EDGE COMPUTING & CDNS (NEW)
// ==========================================
function EdgeChapter() {
  const [requestMode, setRequestMode] = useState('origin');
  const [isRequesting, setIsRequesting] = useState(false);
  const [metrics, setMetrics] = useState({ ttfb: '-', status: 'Idle' });
  const { clearAll, schedule } = useTimeoutManager();

  const simulateRequest = () => {
    if (isRequesting) return;
    clearAll();
    setIsRequesting(true);
    setMetrics({ ttfb: '...', status: 'Routing request...' });

    schedule(() => {
      setMetrics({
        ttfb: requestMode === 'origin' ? '850ms' : '45ms',
        status: requestMode === 'origin' ? 'Served from Virginia (us-east-1)' : 'Served from Tokyo Edge Worker'
      });
      setIsRequesting(false);
    }, requestMode === 'origin' ? 2000 : 500); // UI visual delay
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Frontier: Edge Computing & CDNs</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          If your web server is in Virginia (`us-east-1`) and your user is in Tokyo, the speed of light dictates a minimum Round Trip Time (RTT) of ~140ms. If your server needs to do a DB lookup and render React SSR, you are forcing the user to wait across an ocean. 
        </p>
        <p>
          Modern teams push computation <strong>to the edge</strong>. Using Edge Workers (Cloudflare Workers, Lambda@Edge, Deno Deploy), we execute V8 Isolates in the CDN server physically located in the user's city. We intercept the request, check Auth tokens, inject personalized state into the HTML, and return it instantly, often without ever talking to Virginia.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Globe className="text-blue-400" /> Latency Simulator: User in Tokyo
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          <button 
            onClick={() => { setRequestMode('origin'); setMetrics({ttfb:'-', status:'Idle'}); }}
            className={`p-4 rounded-lg border text-left transition ${requestMode === 'origin' ? 'bg-red-900/30 border-red-500' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}`}
          >
            <div className="font-bold text-red-400 flex items-center gap-2 mb-2"><Server size={18} /> Centralized Origin (Virginia)</div>
            <div className="text-xs text-slate-400">Standard SSR. Tokyo sends request to Virginia. Virginia queries DB, renders HTML, sends back to Tokyo.</div>
          </button>
          
          <button 
            onClick={() => { setRequestMode('edge'); setMetrics({ttfb:'-', status:'Idle'}); }}
            className={`p-4 rounded-lg border text-left transition ${requestMode === 'edge' ? 'bg-green-900/30 border-green-500' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}`}
          >
            <div className="font-bold text-green-400 flex items-center gap-2 mb-2"><Cloud size={18} /> Edge Worker (Tokyo)</div>
            <div className="text-xs text-slate-400">Edge SSR. Tokyo hits Tokyo CDN. V8 Isolate instantly verifies JWT, injects user data, and returns cached HTML.</div>
          </button>
        </div>

        <div className="relative bg-slate-950 rounded-lg border border-slate-800 p-6 flex flex-col items-center min-h-[250px] overflow-hidden">
          {/* Map / Visualization */}
          <div className="w-full flex justify-between items-center mt-8 px-8 z-10">
            <div className="flex flex-col items-center">
              <div className="text-4xl mb-2">🧑🏻‍💻</div>
              <div className="text-xs font-bold text-slate-400">User (Tokyo)</div>
            </div>

            <div className="flex-1 relative flex items-center justify-center h-20">
              {/* Path to Edge */}
              <div className="absolute left-0 w-1/3 border-t-2 border-dashed border-slate-600 top-1/2"></div>
              {/* Path to Origin */}
              <div className="absolute right-0 w-1/3 border-t-2 border-dashed border-slate-600 top-1/2"></div>
              
              {/* The Request Animation */}
              {isRequesting && requestMode === 'origin' && (
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-red-500 shadow-[0_0_15px_red] animate-[pingpong_2s_ease-in-out_infinite]"></div>
              )}
              {isRequesting && requestMode === 'edge' && (
                <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_green] animate-pulse"></div>
              )}
              
              <div className="flex flex-col items-center relative z-10 bg-slate-950 px-4 -translate-x-12">
                <Cloud size={32} className={requestMode === 'edge' ? 'text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'text-slate-600'} />
                <div className="text-[10px] text-slate-400 mt-1">Tokyo CDN Edge</div>
              </div>
            </div>

            <div className="flex flex-col items-center">
               <Server size={40} className={requestMode === 'origin' ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'text-slate-700'} />
               <div className="text-xs font-bold text-slate-400 mt-1">Origin (Virginia)</div>
            </div>
          </div>

          <div className="mt-auto w-full flex justify-between items-end pt-8 border-t border-slate-800">
             <div>
               <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Status</div>
               <div className="text-sm text-blue-300 font-mono">{metrics.status}</div>
             </div>
             <div className="flex items-center gap-4">
               <div className="text-right">
                 <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">TTFB</div>
                 <div className={`text-2xl font-mono font-bold ${metrics.ttfb === '45ms' ? 'text-green-400' : metrics.ttfb === '850ms' ? 'text-red-400' : 'text-slate-300'}`}>{metrics.ttfb}</div>
               </div>
               <button 
                onClick={simulateRequest} 
                disabled={isRequesting}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
               >
                 Execute Request
               </button>
             </div>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-900/20 border-l-4 border-blue-500 p-5 rounded-r">
        <h4 className="text-blue-300 font-bold text-sm mb-2 flex items-center gap-2">
          <Terminal size={16} /> Edge Constraints (V8 Isolates)
        </h4>
        <p className="text-sm text-slate-300 mb-2">
          Edge workers do not run full Node.js. They run raw <strong>V8 Isolates</strong>. This means they boot up in ~1ms (no cold starts like standard AWS Lambdas), but it comes with extreme constraints:
        </p>
        <ul className="text-sm text-slate-400 list-disc pl-5">
          <li>You cannot use native Node APIs (like `fs` or `child_process`).</li>
          <li>Execution time limits are brutal (often strictly capped at 50ms of CPU time).</li>
          <li>You cannot maintain long-lived TCP connections to a database. You must use HTTP-based DB drivers (like PlanetScale or Supabase) or Edge Key-Value stores.</li>
        </ul>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER 2: RENDERING
// ==========================================
function RenderChapter() {
  const [activeStage, setActiveStage] = useState('none');

  const stages = [
    { id: 'parse', name: 'Parse HTML', icon: Box, color: 'text-blue-400' },
    { id: 'style', name: 'Recalculate Style', icon: Zap, color: 'text-purple-400' },
    { id: 'layout', name: 'Layout (Reflow)', icon: Layout, color: 'text-orange-400' },
    { id: 'paint', name: 'Paint', icon: Layers, color: 'text-green-400' },
    { id: 'composite', name: 'Composite', icon: Layers, color: 'text-teal-400' }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Assembly Line: Critical Rendering Path</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          The factory has received the materials (HTML, CSS, JS). Now, it must assemble the car. 
          The browser engine follows a strict, sequential assembly line known as the Critical Rendering Path.
        </p>
        <p>
          <strong>The Golden Rule of Web Performance:</strong> Some assembly line stages are exponentially more expensive than others. 
          If you change an element's `width` in JavaScript, you force the browser to recalculate the geometry of the <em>entire page</em> (Layout). 
          If you change `transform: translateX`, you skip Layout and Paint entirely, jumping straight to the GPU for Compositing.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-white mb-6">Trigger a UI Change</h3>
        
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveStage('layout')}
            className="flex-1 bg-slate-800 hover:bg-slate-700 border border-orange-500/30 p-4 rounded-lg text-left transition"
          >
            <div className="font-mono text-orange-400 text-sm mb-1">element.style.width = '500px'</div>
            <div className="text-xs text-slate-400">Triggers Layout, Paint, and Composite. Highly expensive.</div>
          </button>
          
          <button 
            onClick={() => setActiveStage('paint')}
            className="flex-1 bg-slate-800 hover:bg-slate-700 border border-green-500/30 p-4 rounded-lg text-left transition"
          >
            <div className="font-mono text-green-400 text-sm mb-1">element.style.color = 'red'</div>
            <div className="text-xs text-slate-400">Skips Layout. Triggers Paint and Composite.</div>
          </button>

          <button 
            onClick={() => setActiveStage('composite')}
            className="flex-1 bg-slate-800 hover:bg-slate-700 border border-teal-500/30 p-4 rounded-lg text-left transition"
          >
            <div className="font-mono text-teal-400 text-sm mb-1">transform: translateX(100px)</div>
            <div className="text-xs text-slate-400">Skips Layout and Paint. GPU Compositing only. Very cheap!</div>
          </button>
        </div>

        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 -translate-y-1/2"></div>
          {stages.map((stage, i) => {
            let isActive = false;
            if (activeStage === 'layout' && i >= 2) isActive = true;
            if (activeStage === 'paint' && i >= 3) isActive = true;
            if (activeStage === 'composite' && i >= 4) isActive = true;
            if (activeStage === 'none') isActive = true;

            return (
              <div key={stage.id} className="flex flex-col items-center w-1/5 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-slate-900 transition-all duration-300 ${isActive ? 'bg-slate-800 ' + stage.color : 'bg-slate-800/50 text-slate-600 grayscale'}`}>
                  <stage.icon size={20} />
                </div>
                <div className={`text-xs mt-2 font-semibold text-center transition-colors ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>
                  {stage.name}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <DevToolsWindow tab="Performance">
        <div className="p-4">
          <div className="text-xs text-slate-400 mb-2">Flame Chart (Main Thread)</div>
          <div className="bg-slate-900 rounded p-2 border border-slate-700">
            <div className="h-6 w-full bg-blue-600/50 rounded-sm mb-1 text-[10px] pl-2 leading-6 font-mono border border-blue-500">Task (Event: click)</div>
            <div className="flex gap-1 mb-1">
              <div className="h-6 w-1/3 bg-yellow-600/50 rounded-sm text-[10px] pl-2 leading-6 font-mono border border-yellow-500 truncate">JavaScript (app.js)</div>
              <div className="h-6 w-2/3 bg-purple-600/50 rounded-sm text-[10px] pl-2 leading-6 font-mono border border-purple-500 truncate text-white relative">
                 <span className="absolute top-0 right-0 w-0 h-0 border-t-8 border-r-8 border-transparent border-t-red-500"></span>
                 Recalculate Style
              </div>
            </div>
            <div className="flex gap-1 ml-[33%]">
              <div className="h-6 w-1/2 bg-purple-800/50 rounded-sm text-[10px] pl-2 leading-6 font-mono border border-purple-700 truncate relative">
                 <span className="absolute top-0 right-0 w-0 h-0 border-t-8 border-r-8 border-transparent border-t-red-500"></span>
                 Layout
              </div>
            </div>
          </div>
        </div>
      </DevToolsWindow>
    </div>
  );
}

// ==========================================
// CHAPTER 3: V8 & EVENT LOOP
// ==========================================
function V8Chapter() {
  const [logs, setLogs] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const { clearAll, wait } = useTimeoutManager();

  const runSimulatedEventLoop = async () => {
    if (isExecuting) return;
    clearAll();
    setIsExecuting(true);
    setLogs([]);
    const addLog = (msg, type) => setLogs(l => [...l, { msg, type }]);

    addLog("1. Script starts executing", "sync");
    await wait(600);
    addLog("2. console.log('Start')", "sync");
    await wait(600);
    addLog("3. setTimeout added to Web API (Macrotask)", "macro");
    await wait(600);
    addLog("4. Promise.then added to Microtask Queue", "micro");
    await wait(600);
    addLog("5. console.log('End')", "sync");
    await wait(600);
    addLog("6. Call Stack empty. Checking Microtask...", "system");
    await wait(800);
    addLog("7. Executing Promise: console.log('Promise')", "micro-exec");
    await wait(800);
    addLog("8. Microtasks empty. Rendering UI. Checking Macrotasks...", "system");
    await wait(800);
    addLog("9. Executing Timeout: console.log('Timeout')", "macro-exec");
    setIsExecuting(false);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Brain: V8 & The Event Loop</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          JavaScript is strictly single-threaded. Imagine a restaurant with exactly <strong>one chef</strong>. 
          If the chef decides to peel 10,000 potatoes synchronously, the entire restaurant freezes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="bg-red-900/20 border border-red-800/50 rounded-lg p-4">
          <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2">
            <AlertTriangle size={18} /> Microtasks (Promises)
          </h4>
          <div className="text-sm text-red-300 mb-2 font-semibold">Analogy: The "Code Blue"</div>
          <p className="text-xs text-slate-300">
            Highest priority. Rule: <strong>Finish EVERY Microtask in the queue before doing anything else.</strong> Recursively resolving Promises will freeze the UI forever.
          </p>
        </div>
        <div className="bg-blue-900/20 border border-blue-800/50 rounded-lg p-4">
          <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
            <Clock size={18} /> Macrotasks (setTimeout)
          </h4>
          <div className="text-sm text-blue-300 mb-2 font-semibold">Analogy: The "Waiting Room"</div>
          <p className="text-xs text-slate-300">
            Rule: <strong>Process EXACTLY ONE Macrotask, then pause to see if the UI needs to paint.</strong> Use `setTimeout(..., 0)` to yield the main thread on heavy tasks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="min-w-0 bg-slate-900 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-white">Execution</h3>
            <button 
              onClick={runSimulatedEventLoop} disabled={isExecuting}
              className={`px-3 py-1 rounded text-xs font-bold ${isExecuting ? 'bg-slate-700 text-slate-500' : 'bg-green-600 hover:bg-green-500 text-white'}`}
            >
              Run Code
            </button>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-sm font-mono text-slate-300">
<span className="text-purple-400">console</span>.log(<span className="text-green-400">'Start'</span>);{'\n'}
<span className="text-blue-400">setTimeout</span>(() {'=>'} {'{'}{'\n'}
  <span className="text-purple-400">console</span>.log(<span className="text-green-400">'Timeout'</span>);{'\n'}
{'}'}, <span className="text-orange-400">0</span>);{'\n'}
<span className="text-blue-400">Promise</span>.resolve().then(() {'=>'} {'{'}{'\n'}
  <span className="text-purple-400">console</span>.log(<span className="text-green-400">'Promise'</span>);{'\n'}
{'}'});{'\n'}
<span className="text-purple-400">console</span>.log(<span className="text-green-400">'End'</span>);
          </pre>
        </div>

        <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs overflow-y-auto h-64">
          {logs.map((log, i) => (
            <div key={i} className={`mb-1 ${log.color || 'text-slate-300'}`}>{log.msg}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: WEBASSEMBLY
// ==========================================
function WasmChapter() {
  const [pipelineState, setPipelineState] = useState('idle');
  const { clearAll, schedule } = useTimeoutManager();

  const triggerPipeline = async (type) => {
    if (pipelineState !== 'idle') return;
    clearAll();
    setPipelineState(type);
    
    schedule(() => {
      setPipelineState('idle');
    }, type === 'js' ? 4000 : 1500);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Heavy Machinery: WebAssembly</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          JavaScript is an incredibly flexible, dynamic chef. You can hand it an array of strings, numbers, and objects, and it will figure out how to iterate over them. But that flexibility has a massive performance cost.
        </p>
        <p>
          When you need to slice 10,000 carrots (video encoding, 3D rendering, CAD parsing), you don't want a flexible chef who stops to inspect every carrot. You want an <strong>industrial stamping press</strong>. That is WebAssembly (Wasm).
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-700 p-6 mb-8">
        <h3 className="text-lg font-bold text-white mb-6">JIT Compilation vs Ahead-of-Time (AOT)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* JS Pipeline */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-yellow-400 font-bold flex items-center gap-2">
                <Code2 size={18} /> JavaScript (JIT)
              </h4>
              <button 
                onClick={() => triggerPipeline('js')} disabled={pipelineState !== 'idle'}
                className="px-3 py-1 bg-yellow-600 hover:bg-yellow-500 rounded text-xs font-bold text-white transition disabled:opacity-50"
              >
                Execute JS
              </button>
            </div>
            
            <div className="space-y-2 relative border-l-2 border-slate-700 pl-4 ml-2">
              <PipelineStep active={pipelineState === 'js'} delay={0} duration={800} label="1. Download & Parse Text" color="bg-slate-600" />
              <PipelineStep active={pipelineState === 'js'} delay={800} duration={800} label="2. Compile to Bytecode (Ignition)" color="bg-orange-500" />
              <PipelineStep active={pipelineState === 'js'} delay={1600} duration={800} label="3. Optimize (TurboFan)" color="bg-blue-500" />
              <PipelineStep active={pipelineState === 'js'} delay={2400} duration={800} label="4. Execute Machine Code" color="bg-green-500" />
              
              {pipelineState === 'js' && (
                <div className="absolute top-[60%] left-[-8px] w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
              )}
            </div>
          </div>

          {/* Wasm Pipeline */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-purple-400 font-bold flex items-center gap-2">
                <Binary size={18} /> WebAssembly (AOT)
              </h4>
              <button 
                onClick={() => triggerPipeline('wasm')} disabled={pipelineState !== 'idle'}
                className="px-3 py-1 bg-purple-600 hover:bg-purple-500 rounded text-xs font-bold text-white transition disabled:opacity-50"
              >
                Execute Wasm
              </button>
            </div>
            
            <div className="space-y-2 relative border-l-2 border-slate-700 pl-4 ml-2">
              <PipelineStep active={pipelineState === 'wasm'} delay={0} duration={400} label="1. Fetch Binary" color="bg-purple-500" />
              <PipelineStep active={pipelineState === 'wasm'} delay={400} duration={300} label="2. Decode (Liftoff)" color="bg-blue-400" />
              <PipelineStep active={pipelineState === 'wasm'} delay={700} duration={500} label="3. Execute Machine Code" color="bg-green-400" />
            </div>
          </div>

        </div>

        {/* Architecture Sketch: The JIT Trapdoor */}
        <div className="mt-8 bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs">
          <div className="text-slate-500 mb-4 font-mono uppercase font-bold text-[10px]">Architecture Sketch: The De-optimization Trapdoor</div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center bg-slate-900 p-3 rounded border border-slate-700 w-full md:w-1/3">
              <span className="text-yellow-400 font-bold mb-1 font-mono">sum(1, 2)</span>
              <span className="text-[10px] text-slate-400 text-center">JS assumes `sum` takes integers. TurboFan compiles fast integer machine code.</span>
            </div>
            
            <div className="flex flex-col items-center relative w-full md:w-1/3">
               <ArrowRight className="text-slate-600 mb-2" />
               <div className="bg-red-900/30 border border-red-500/50 text-red-400 p-2 rounded text-[10px] font-mono whitespace-nowrap z-10">
                 sum("hello", 2)
               </div>
               {/* Trapdoor arrow */}
               <svg className="absolute top-10 left-1/2 -translate-x-1/2 w-8 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
            </div>

            <div className="flex flex-col items-center bg-slate-900 p-3 rounded border border-red-800/50 w-full md:w-1/3 mt-6 md:mt-0">
              <span className="text-red-400 font-bold mb-1 font-mono">De-Optimize!</span>
              <span className="text-[10px] text-slate-400 text-center">Types changed! JS panics, trashes the compiled code, and falls back to the slow Interpreter. Wasm <strong>never</strong> does this.</span>
            </div>
          </div>
        </div>

      </div>

      <div className="bg-purple-900/20 border-l-4 border-purple-500 p-5 rounded-r mt-8">
        <h4 className="text-purple-300 font-bold text-sm mb-2 flex items-center gap-2">
          <Terminal size={16} /> The Practical Reality Check
        </h4>
        <p className="text-sm text-slate-300 mb-2">
          Do not rewrite your React app in WebAssembly (like Blazor or Rust/Yew) just for speed. The DOM is still the DOM, and crossing the bridge between Wasm and the DOM is actually <strong>slower</strong> than letting JS handle it.
        </p>
        <p className="text-sm text-slate-300 font-bold">
          When to use it:
        </p>
        <ul className="text-sm text-slate-400 list-disc pl-5 mt-1">
          <li>Figma uses Wasm to power its C++ rendering engine via WebGL.</li>
          <li>Porting heavy C/Rust libraries (like SQLite or FFmpeg) directly into the browser.</li>
          <li>Processing raw ArrayBuffers (image/audio manipulation) before handing them to an OffscreenCanvas.</li>
        </ul>
      </div>
    </div>
  );
}

function PipelineStep({ active, delay, duration, label, color }) {
  return (
    <div className="h-8 relative bg-slate-800 rounded overflow-hidden">
      <div 
        className={`absolute top-0 left-0 h-full ${color} transition-all ease-linear`}
        style={{ 
          width: active ? '100%' : '0%',
          transitionDuration: active ? `${duration}ms` : '0ms',
          transitionDelay: active ? `${delay}ms` : '0ms'
        }}
      ></div>
      <div className="absolute top-0 left-0 w-full h-full flex items-center px-3 text-xs font-bold text-white z-10 drop-shadow-md">
        {label}
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: NATIVE BROWSER APIS
// ==========================================
function BrowserAPIsChapter() {
  const apis = [
    {
      name: "Web Workers & OffscreenCanvas",
      icon: Cpu,
      color: "text-rose-400",
      bg: "bg-rose-900/20",
      border: "border-rose-800/50",
      theOldWay: "Running heavy JSON parsing or crypto on the Main Thread.",
      theProblem: "The browser only has one Main Thread. If you are doing heavy math, you cannot paint the screen. Your app stutters.",
      theBetterPattern: "Spawn a Web Worker to do the math in the background. Transfer an OffscreenCanvas to the Worker to render 3D graphics off the main thread."
    },
    {
      name: "Cache API & Service Workers",
      icon: HardDrive,
      color: "text-cyan-400",
      bg: "bg-cyan-900/20",
      border: "border-cyan-800/50",
      theOldWay: "localStorage.setItem('data', JSON.stringify(hugeArray))",
      theProblem: "localStorage is strictly synchronous and blocks the Main Thread. It has a tiny 5MB limit.",
      theBetterPattern: "Use Service Workers to intercept requests and the Cache Storage API to store massive raw Response objects asynchronously."
    },
    {
      name: "Broadcast Channel API",
      icon: Radio,
      color: "text-indigo-400",
      bg: "bg-indigo-900/20",
      border: "border-indigo-800/50",
      theOldWay: "Polling the server, or hacky window.addEventListener('storage') tricks.",
      theProblem: "If a user has 5 tabs open, and logs out of Tab A, you need Tab B to log out too. Polling wastes server money.",
      theBetterPattern: "A native Pub/Sub message bus. Tab A broadcasts a 'LOGOUT' message. All other tabs instantly receive it. Zero server round-trips."
    },
    {
      name: "Intersection Observer",
      icon: Eye,
      color: "text-emerald-400",
      bg: "bg-emerald-900/20",
      border: "border-emerald-800/50",
      theOldWay: "window.addEventListener('scroll', checkPosition)",
      theProblem: "Reading element.getBoundingClientRect() inside a scroll event forces Layout Thrashing hundreds of times a second.",
      theBetterPattern: "Offloads visibility checking entirely to the browser's internal compositor thread (C++). Zero layout thrashing."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Toolkit: Native Browser APIs</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          Frameworks are heavy. They fight for execution time on the Main Thread. 
          One of the best habits you can build is to <strong>starve the Main Thread</strong> by handing work directly to the native C++/Rust browser engines where possible.
        </p>
      </div>

      <div className="space-y-6 mt-8">
        {apis.map((api, idx) => (
          <div key={idx} className={`border ${api.border} bg-slate-900 rounded-xl overflow-hidden shadow-lg`}>
            <div className={`${api.bg} px-6 py-4 flex items-center gap-3 border-b border-slate-800`}>
              <api.icon className={`w-6 h-6 ${api.color}`} />
              <h3 className={`text-xl font-bold ${api.color}`}>{api.name}</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <div className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> The Anti-Pattern
                </div>
                <div className="bg-slate-950 border border-red-900/30 text-red-400 font-mono text-xs p-3 rounded mb-4">
                  {api.theOldWay}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{api.theProblem}</p>
              </div>
              <div className="relative">
                <div className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> The Better Pattern
                </div>
                <p className="text-sm text-slate-300 leading-relaxed font-medium">{api.theBetterPattern}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: MICRO-FRONTENDS
// ==========================================
function MfeChapter() {
  const [arch, setArch] = useState('monolith');
  const [deploying, setDeploying] = useState(null);
  const [versions, setVersions] = useState({ video: 1, chat: 1, recs: 1 });
  const [stitchStep, setStitchStep] = useState(0);
  const { clearAll, schedule } = useTimeoutManager();

  const triggerDeploy = (team) => {
    if (deploying) return;
    clearAll();
    setDeploying(arch === 'monolith' ? 'all' : team);
    schedule(() => {
      setVersions(v => ({ 
        ...v, 
        video: arch === 'monolith' || team === 'video' ? v.video + 1 : v.video,
        chat: arch === 'monolith' || team === 'chat' ? v.chat + 1 : v.chat,
        recs: arch === 'monolith' || team === 'recs' ? v.recs + 1 : v.recs
      }));
      setDeploying(null);
    }, arch === 'monolith' ? 3000 : 800);
  };

  const stitchingSteps = [
    { title: "1. The App Shell Boots", desc: "The user navigates to YouTube.com. The browser downloads the 'Host' (App Shell). It initializes React and sets up the layout (Header, Sidebar)." },
    { title: "2. Lazy Routing", desc: "React Router hits a route requiring the Live Chat. Instead of having the code locally, it hits a lazy boundary: `const Chat = React.lazy(() => import('chatApp/Widget'))`." },
    { title: "3. Fetching the Manifest", desc: "Webpack dynamically injects a `<script>` tag to fetch `https://chat.cdn.com/remoteEntry.js`. This tiny 2KB file is the 'menu' of what Team Chat exposes." },
    { title: "4. Dependency Negotiation", desc: "The Host reads the manifest. Team Chat says, 'I need React v18'. The Host replies, 'I already loaded React v18, here is my memory pointer.' (Singleton sharing)." },
    { title: "5. Downloading the Chunk", desc: "The Host now knows exactly which specific JS chunk contains the Chat component and downloads it. It executes it natively in the DOM. No iframes!" }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Grid: Micro-Frontends & Federation</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          On large teams, the bottleneck is no longer CPU cycles or network latency. The bottleneck is <strong>human communication</strong>. 
          If 500 engineers are committing code to a single React application (The Monolith), your CI/CD pipeline becomes a multi-hour traffic jam. 
        </p>
        <p>
          Micro-Frontends (MFE) solve this by treating a single webpage not as one app, but as a <strong>grid of independent applications</strong> stitched together at runtime using Webpack Module Federation or Rspack.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-around items-center p-6 bg-slate-900 rounded-xl mb-8 border border-slate-700 shadow-xl">
        <div className="text-center mb-6 md:mb-0">
          <div className="text-5xl mb-2 animate-bounce">🥵</div>
          <div className="text-sm font-bold text-red-400">The Monolith Developer</div>
          <div className="text-[10px] text-slate-400 mt-1 mb-3">"Someone broke main again..."</div>
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-800 rounded-lg border-2 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <div className="text-center">
              <div className="text-3xl">📦</div>
              <div className="text-[10px] font-mono text-red-300 mt-1">15MB bundle.js</div>
            </div>
          </div>
          <div className="text-xs text-red-400 mt-2">45-min Build Time</div>
        </div>
        
        <div className="text-3xl text-slate-600 font-bold px-8 italic">VS</div>
        
        <div className="text-center">
          <div className="text-sm font-bold text-blue-400 mb-4">The MFE Autonomous City</div>
          <div className="flex gap-6 justify-center">
            <div className="flex flex-col items-center">
              <div className="text-4xl mb-2">😎</div>
              <div className="text-[10px] text-slate-400">Team Player</div>
              <div className="w-12 h-12 bg-slate-800 rounded border border-blue-500/50 flex items-center justify-center mt-2 shadow-[0_0_10px_rgba(59,130,246,0.3)] text-xl">🧱</div>
              <div className="text-[9px] text-blue-300 mt-1">2-min build</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl mb-2">🤓</div>
              <div className="text-[10px] text-slate-400">Team Chat</div>
              <div className="w-12 h-12 bg-slate-800 rounded border border-green-500/50 flex items-center justify-center mt-2 shadow-[0_0_10px_rgba(34,197,94,0.3)] text-xl">🧱</div>
              <div className="text-[9px] text-green-300 mt-1">2-min build</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl mb-2">🤠</div>
              <div className="text-[10px] text-slate-400">Team Recs</div>
              <div className="w-12 h-12 bg-slate-800 rounded border border-purple-500/50 flex items-center justify-center mt-2 shadow-[0_0_10px_rgba(168,85,247,0.3)] text-xl">🧱</div>
              <div className="text-[9px] text-purple-300 mt-1">2-min build</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 border-b border-slate-800 pb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Blocks className="text-blue-400" /> Deployment Blast Radius Simulator
          </h3>
          <div className="flex bg-slate-950 p-1 rounded-lg mt-4 md:mt-0 border border-slate-800">
            <button 
              onClick={() => setArch('monolith')}
              className={`px-4 py-1 text-xs font-bold rounded ${arch === 'monolith' ? 'bg-red-900/40 text-red-400 border border-red-500/50' : 'text-slate-500 hover:text-slate-300'}`}
            >
              The Monolith
            </button>
            <button 
              onClick={() => setArch('mfe')}
              className={`px-4 py-1 text-xs font-bold rounded ${arch === 'mfe' ? 'bg-blue-900/40 text-blue-400 border border-blue-500/50' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Micro-Frontends
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-400 mb-6 text-center">
          Action: The Live Chat team wants to release a new feature. Click "Deploy Chat" below.
        </p>

        <div className="wm-code-surface relative w-full max-w-2xl mx-auto border rounded-xl overflow-hidden shadow-2xl">
          <div className="wm-surface-muted h-12 border-b flex items-center px-4">
            <Video className="text-red-500 mr-2" />
            <div className="h-4 w-24 bg-slate-700 rounded"></div>
            <div className="ml-auto h-6 w-32 bg-slate-800 rounded-full"></div>
          </div>
          <div className="p-4 grid grid-cols-12 gap-4 relative">
            {deploying === 'all' && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center border-4 border-red-500/50">
                <RefreshCw className="w-10 h-10 text-red-400 animate-spin mb-4" />
                <div className="text-red-400 font-mono font-bold">REBUILDING ENTIRE MONOLITH (15MB)</div>
                <div className="text-xs text-slate-400 mt-2">Video player and Recommendations are offline during build.</div>
              </div>
            )}
            <div className={`wm-surface-muted col-span-8 rounded-lg p-3 border-2 ${deploying === 'video' ? 'border-blue-500' : 'border-slate-800'} relative transition-colors`}>
              <div className="flex justify-between items-center mb-2">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Team Player</div>
                <div className="text-[10px] font-mono bg-slate-900 px-1 rounded text-slate-400">v{versions.video}.0</div>
              </div>
              <div className="w-full aspect-video bg-black rounded flex items-center justify-center">
                <Video className="w-12 h-12 text-slate-700" />
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-4">
              <div className={`wm-surface-muted flex-1 rounded-lg p-3 border-2 ${deploying === 'chat' ? 'border-green-500 bg-green-900/10' : 'border-slate-800'} relative transition-colors flex flex-col`}>
                {deploying === 'chat' && arch === 'mfe' && (
                  <div className="absolute inset-0 bg-slate-900/90 z-10 flex flex-col items-center justify-center rounded-lg">
                    <RefreshCw className="w-6 h-6 text-green-400 animate-spin mb-2" />
                    <div className="text-[9px] text-green-400 font-mono text-center">Fetching remoteEntry.js...</div>
                  </div>
                )}
                <div className="flex justify-between items-center mb-2">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Team Chat</div>
                  <div className="text-[10px] font-mono bg-slate-900 px-1 rounded text-green-400">v{versions.chat}.0</div>
                </div>
                <div className="wm-code-surface flex-1 border rounded flex flex-col p-2 gap-2">
                   <div className="h-3 w-3/4 bg-slate-800 rounded"></div>
                   <div className="h-3 w-1/2 bg-slate-800 rounded"></div>
                   <div className="mt-auto flex gap-1">
                     <div className="h-6 flex-1 bg-slate-800 rounded"></div>
                     <button 
                        onClick={() => triggerDeploy('chat')}
                        className="bg-green-600 hover:bg-green-500 text-white text-[9px] font-bold px-2 rounded transition"
                     >
                       Deploy Chat
                     </button>
                   </div>
                </div>
              </div>
              <div className={`wm-surface-muted flex-1 rounded-lg p-3 border-2 ${deploying === 'recs' ? 'border-purple-500' : 'border-slate-800'} relative transition-colors`}>
                <div className="flex justify-between items-center mb-2">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Team Recs</div>
                  <div className="text-[10px] font-mono bg-slate-900 px-1 rounded text-purple-400">v{versions.recs}.0</div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <div className="w-10 h-6 bg-slate-800 rounded"></div>
                    <div className="flex-1 flex flex-col gap-1 justify-center"><div className="h-1.5 w-full bg-slate-700 rounded"></div><div className="h-1.5 w-1/2 bg-slate-800 rounded"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-4 mt-12 border-t border-slate-800 pt-8">The Mechanics: Runtime Stitching</h3>
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          You might be wondering: If Team Chat and Team Video are in completely separate GitHub repositories... <strong>how do they end up on the exact same webpage without using a slow, isolated `&lt;iframe&gt;`?</strong>
        </p>
        <p>
          The answer is <strong>Runtime Stitching</strong>. Think of the main application (The Host) like a Nintendo Switch console. It provides the power and the core OS (React). The Micro-Frontends (The Remotes) are the game cartridges. 
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3 flex flex-col gap-2">
          {stitchingSteps.map((s, i) => (
            <button
              key={i}
              onClick={() => setStitchStep(i)}
              className={`text-left p-3 rounded-lg border transition-all ${stitchStep === i ? 'bg-blue-900/30 border-blue-500 text-blue-300 shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:bg-slate-800'}`}
            >
              <div className={`text-xs font-bold mb-1 ${stitchStep === i ? 'text-blue-400' : 'text-slate-400'}`}>{s.title}</div>
            </button>
          ))}
        </div>

        <div className="lg:w-2/3 bg-slate-950 rounded-lg border border-slate-800 p-6 relative min-h-[300px] flex items-center justify-center">
          <div className="absolute top-4 left-4 text-[10px] text-slate-500 font-mono uppercase font-bold tracking-widest">Architecture Sketch: The Network Flow</div>
          <div className="text-slate-300 text-sm leading-relaxed mt-4 max-w-md text-center h-20">
            {stitchingSteps[stitchStep].desc}
          </div>
          <div className="absolute bottom-6 left-0 w-full flex justify-center items-end px-8 gap-4">
            <div className={`flex flex-col items-center transition-all duration-500 ${stitchStep >= 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="w-32 h-24 bg-blue-900/20 border-2 border-blue-500 rounded flex items-center justify-center text-blue-400 shadow-lg relative">
                <Box size={32} />
                <div className="absolute -top-3 bg-slate-900 px-2 text-[10px] font-bold text-blue-300">App Shell</div>
                {stitchStep >= 3 && <div className="absolute bottom-2 text-[9px] bg-blue-900/50 px-1 rounded text-blue-200">React v18 (Memory)</div>}
              </div>
            </div>
            <div className="flex-1 max-w-[150px] relative h-24">
               {stitchStep === 1 && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-slate-500 animate-pulse">
                   <span className="text-[10px] font-mono mb-1 text-yellow-400 text-center w-32">import('chat')</span>
                   <ArrowRight size={24} className="text-yellow-500" />
                 </div>
               )}
               {stitchStep === 2 && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-green-400">
                   <DownloadCloud size={24} className="animate-bounce" />
                   <span className="text-[10px] font-mono mt-1 text-center w-32">fetch(remoteEntry)</span>
                 </div>
               )}
               {stitchStep === 3 && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-purple-400">
                   <RefreshCw size={24} className="animate-spin" />
                 </div>
               )}
               {stitchStep === 4 && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-green-400">
                   <Puzzle size={24} className="animate-pulse shadow-[0_0_15px_green] rounded-full" />
                   <span className="text-[10px] font-bold mt-1 uppercase text-center w-32">Mounted!</span>
                 </div>
               )}
            </div>
            <div className={`flex flex-col items-center transition-all duration-500 ${stitchStep >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="w-32 h-24 bg-green-900/20 border-2 border-green-500 border-dashed rounded flex flex-col items-center justify-center text-green-400 relative">
                <FileCode size={24} className="mb-1" />
                <div className="text-[10px] font-mono">remoteEntry.js</div>
                <div className="absolute -top-3 bg-slate-900 px-2 text-[10px] font-bold text-green-300">CDN Bucket</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: RESILIENCY & FAULT TOLERANCE (NEW)
// ==========================================
function ResiliencyChapter() {
  const [apiState, setApiState] = useState('healthy'); // healthy, dead
  const [breakerState, setBreakerState] = useState('closed'); // closed, open, half-open
  const [uiLogs, setUiLogs] = useState([]);
  const { clearAll, schedule } = useTimeoutManager();
  
  const failApi = () => {
    setApiState('dead');
  };

  const recoverApi = () => {
    setApiState('healthy');
  };

  const fetchRecommendations = () => {
    clearAll();

    // Determine what happens based on Breaker State
    if (breakerState === 'open') {
      // Circuit is open, don't even try the network. Instantly return fallback.
      logEvent('Circuit is OPEN. Network request blocked. Showing cached fallback instantly.', 'text-yellow-400');
      return;
    }

    if (breakerState === 'half-open') {
      logEvent('Circuit HALF-OPEN. Probing the network...', 'text-blue-400');
    } else {
      logEvent('Fetching /api/recommendations...', 'text-slate-400');
    }

    // Simulate network delay
    schedule(() => {
      if (apiState === 'dead') {
        if (breakerState === 'half-open') {
          logEvent('Probe FAILED. API still dead. Circuit tripped back to OPEN.', 'text-red-500 font-bold');
          setBreakerState('open');
        } else {
          logEvent('Network Timeout (5000ms). API is dead. Tripping Circuit to OPEN.', 'text-red-500 font-bold');
          setBreakerState('open');
        }
      } else {
        if (breakerState === 'half-open') {
          logEvent('Probe SUCCESS! API recovered. Circuit resetting to CLOSED.', 'text-green-400 font-bold');
          setBreakerState('closed');
        } else {
          logEvent('200 OK. Rendered Recommendations.', 'text-green-400');
        }
      }
    }, 800);
  };

  const triggerHalfOpen = () => {
    if (breakerState === 'open') {
      setBreakerState('half-open');
      logEvent('Breaker timeout expired. Moving to HALF-OPEN to test recovery.', 'text-purple-400 italic');
    }
  };

  const logEvent = (msg, color) => {
    setUiLogs(prev => [...prev.slice(-4), { msg, color }]);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Shield: Resiliency & Fault Tolerance</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          At Amazon scale, it's not a question of <em>if</em> a microservice goes down, but <em>when</em>. If the "Product Reviews" API crashes in `us-east-1`, the rest of the product page—the image, the title, the "Buy Now" button—must continue to function perfectly. 
        </p>
        <p>
          Thoughtful frontend systems prevent cascading failures by implementing <strong>Frontend Circuit Breakers</strong>. Just like in a house, if a surge occurs in one room, the breaker trips to protect the rest of the house from catching fire. 
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <ShieldAlert className="text-red-400" /> Circuit Breaker Simulator
          </h3>
          <div className="flex gap-2">
             <button onClick={apiState === 'healthy' ? failApi : recoverApi} className={`px-3 py-1 rounded text-xs font-bold ${apiState === 'healthy' ? 'bg-red-900/40 text-red-400 border border-red-500/50 hover:bg-red-900/80' : 'bg-green-900/40 text-green-400 border border-green-500/50 hover:bg-green-900/80'}`}>
               {apiState === 'healthy' ? 'Kill Backend API' : 'Recover Backend API'}
             </button>
             {breakerState === 'open' && (
               <button onClick={triggerHalfOpen} className="px-3 py-1 rounded text-xs font-bold bg-purple-900/40 text-purple-400 border border-purple-500/50 hover:bg-purple-900/80">
                 Wait 10s (Simulate Timeout)
               </button>
             )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Component UI */}
          <div className="border border-slate-700 rounded-lg p-4 bg-slate-950 flex flex-col items-center justify-center relative min-h-[160px]">
            <div className="absolute top-2 left-2 text-[10px] text-slate-500 font-mono">React Component</div>
            
            {breakerState === 'open' ? (
              <div className="text-center p-3 border border-yellow-500/30 bg-yellow-900/20 rounded">
                <AlertTriangle className="mx-auto text-yellow-500 w-8 h-8 mb-2" />
                <div className="text-xs text-yellow-400 font-bold">Fallback UI</div>
                <div className="text-[10px] text-yellow-300/70">Showing cached items.</div>
              </div>
            ) : (
               <div className="text-center">
                 <button onClick={fetchRecommendations} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition">
                   Load Products
                 </button>
               </div>
            )}
          </div>

          {/* The Breaker State */}
          <div className="border border-slate-700 rounded-lg p-4 bg-slate-950 flex flex-col items-center justify-center relative min-h-[160px]">
            <div className="absolute top-2 left-2 text-[10px] text-slate-500 font-mono">The Circuit Breaker</div>
            {breakerState === 'closed' && (
              <div className="text-green-500 flex flex-col items-center">
                <ShieldCheck size={48} className="mb-2" />
                <div className="font-bold tracking-widest uppercase">Closed (Passing)</div>
              </div>
            )}
            {breakerState === 'open' && (
              <div className="text-red-500 flex flex-col items-center">
                <AlertOctagon size={48} className="mb-2 animate-pulse" />
                <div className="font-bold tracking-widest uppercase">Open (Tripped)</div>
              </div>
            )}
            {breakerState === 'half-open' && (
              <div className="text-blue-500 flex flex-col items-center">
                <RefreshCw size={48} className="mb-2 animate-spin" />
                <div className="font-bold tracking-widest uppercase text-center text-sm">Half-Open<br/><span className="text-[10px] font-normal text-slate-400">Testing connection...</span></div>
              </div>
            )}
          </div>

          {/* Network Target */}
          <div className={`border rounded-lg p-4 flex flex-col items-center justify-center relative min-h-[160px] transition-colors ${apiState === 'healthy' ? 'bg-slate-950 border-slate-700' : 'bg-red-950/20 border-red-500/50'}`}>
            <div className="absolute top-2 left-2 text-[10px] text-slate-500 font-mono">Target Backend</div>
            <Server size={48} className={apiState === 'healthy' ? 'text-green-400 mb-2' : 'text-red-500 mb-2 drop-shadow-[0_0_8px_red]'} />
            <div className={`font-bold ${apiState === 'healthy' ? 'text-green-400' : 'text-red-500'}`}>
              {apiState === 'healthy' ? 'API Healthy' : 'API DEAD (503)'}
            </div>
          </div>
        </div>

        {/* Console */}
        <div className="bg-slate-950 rounded border border-slate-800 p-3 font-mono text-xs h-28 flex flex-col justify-end">
          {uiLogs.map((log, i) => (
            <div key={i} className={`mb-1 ${log.color}`}>{log.msg}</div>
          ))}
          {uiLogs.length === 0 && <div className="text-slate-600">Waiting for interaction...</div>}
        </div>
      </div>
      
      <div className="bg-blue-900/20 border-l-4 border-blue-500 p-5 rounded-r">
        <h4 className="text-blue-300 font-bold text-sm mb-2 flex items-center gap-2">
          <Terminal size={16} /> The Three States of a Breaker
        </h4>
        <ul className="text-sm text-slate-300 space-y-2">
          <li><span className="text-green-400 font-bold">Closed:</span> Everything is fine. Requests flow normally to the backend.</li>
          <li><span className="text-red-400 font-bold">Open:</span> The backend failed 3 times in a row. The circuit "trips". <strong>Crucially, it immediately stops sending network requests.</strong> It instantly returns a fallback UI. This prevents the browser from hanging, and protects the struggling backend from being DDOS'd by retries.</li>
          <li><span className="text-blue-400 font-bold">Half-Open:</span> After 10 seconds of being "Open", the breaker lets <em>exactly one</em> request through. If it succeeds, the breaker closes. If it fails, the breaker snaps back to Open.</li>
        </ul>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: REAL-TIME PROTOCOLS (NEW)
// ==========================================
function RealtimeChapter() {
  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Pulse: Real-Time Protocols</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          HTTP was designed for documents: the client asks, the server answers. But what happens when you build a collaborative editor, a live sports dashboard, or a multi-player game? The server needs to push data to the client <em>unprompted</em>.
        </p>
        <p>
          It is easy to default to <code>setInterval</code> polling or jump straight to WebSockets for everything. The better move is to choose the exact protocol for the specific data shape.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* Polling */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-red-900/50 text-red-300 text-[10px] px-2 py-1 font-bold rounded-bl">The Anti-Pattern</div>
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <Hourglass className="text-red-400 w-5 h-5" /> Short Polling
          </h3>
          <p className="text-sm text-slate-400 mb-4 h-10">Client asks the server every 5 seconds: "Any updates?" Server replies: "No."</p>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-500 mb-4 flex flex-col gap-1">
            <div className="flex justify-between"><span>Client: Data?</span><ArrowRight className="w-3 h-3 text-slate-600"/><span>Server: No</span></div>
            <div className="flex justify-between"><span>Client: Data?</span><ArrowRight className="w-3 h-3 text-slate-600"/><span>Server: No</span></div>
            <div className="flex justify-between text-red-400"><span>Client: Data?</span><ArrowRight className="w-3 h-3"/><span>Server: Yes!</span></div>
          </div>
          <div className="text-xs text-red-300 border-l-2 border-red-500 pl-2">
            Wastes massive amounts of server CPU and mobile battery establishing new TCP handshakes for empty responses.
          </div>
        </div>

        {/* SSE */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-green-900/50 text-green-300 text-[10px] px-2 py-1 font-bold rounded-bl">The Hidden Gem</div>
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <List className="text-green-400 w-5 h-5" /> Server-Sent Events (SSE)
          </h3>
          <p className="text-sm text-slate-400 mb-4 h-10">A single, long-lived HTTP connection. The server pushes data in one direction.</p>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-500 mb-4 flex flex-col gap-1">
            <div className="flex justify-between text-green-500"><span>Client connects</span><ArrowRight className="w-3 h-3"/><span>Connection held</span></div>
            <div className="flex justify-between text-green-400"><span></span><ArrowRight className="w-3 h-3 rotate-180"/><span>Server: Price update!</span></div>
            <div className="flex justify-between text-green-400"><span></span><ArrowRight className="w-3 h-3 rotate-180"/><span>Server: Price update!</span></div>
          </div>
          <div className="text-xs text-green-300 border-l-2 border-green-500 pl-2">
            Uses standard HTTP. Native browser reconnection. Unidirectional. Perfect for Stock Tickers or Live News feeds. 
          </div>
        </div>

        {/* WebSockets */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-blue-900/50 text-blue-300 text-[10px] px-2 py-1 font-bold rounded-bl">The Workhorse</div>
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <MessageSquare className="text-blue-400 w-5 h-5" /> WebSockets
          </h3>
          <p className="text-sm text-slate-400 mb-4 h-10">Upgrades HTTP to a persistent, fully bi-directional TCP tunnel.</p>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-500 mb-4 flex flex-col gap-1">
            <div className="flex justify-between text-blue-400"><span>Client: I typed 'A'</span><ArrowRight className="w-3 h-3"/><span></span></div>
            <div className="flex justify-between text-blue-400"><span></span><ArrowRight className="w-3 h-3 rotate-180"/><span>Server: Bob typed 'B'</span></div>
            <div className="flex justify-between text-blue-400"><span>Client: cursor move</span><ArrowRight className="w-3 h-3"/><span></span></div>
          </div>
          <div className="text-xs text-blue-300 border-l-2 border-blue-500 pl-2">
            Low latency, two-way framing. Stateful (requires sticky load balancers). Perfect for Chat Apps and Figma.
          </div>
        </div>

        {/* WebRTC */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-purple-900/50 text-purple-300 text-[10px] px-2 py-1 font-bold rounded-bl">The Direct Wire</div>
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <Video className="text-purple-400 w-5 h-5" /> WebRTC
          </h3>
          <p className="text-sm text-slate-400 mb-4 h-10">Bypasses the server entirely. Peer-to-Peer connection using UDP.</p>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-500 mb-4 flex flex-col gap-1 items-center justify-center h-[60px]">
            <div className="flex w-full justify-between items-center text-purple-400 font-bold px-4">
              <span>Client A</span>
              <div className="flex-1 flex justify-center"><ArrowRight className="w-4 h-4"/><ArrowRight className="w-4 h-4 rotate-180"/></div>
              <span>Client B</span>
            </div>
          </div>
          <div className="text-xs text-purple-300 border-l-2 border-purple-500 pl-2">
            Zero server bottleneck. Uses UDP, so dropped frames don't pause the stream. Essential for Zoom and Live Video.
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER: EXTREME SECURITY (NEW)
// ==========================================
function SecurityChapter() {
  const [cspEnabled, setCspEnabled] = useState(true);
  const [logs, setLogs] = useState([]);
  const { clearAll, schedule } = useTimeoutManager();

  const simulateAttack = () => {
    clearAll();
    setLogs([]);
    setLogs(l => [...l, { msg: "Loading 3rd-party analytics script...", color: "text-slate-400" }]);
    
    schedule(() => {
      setLogs(l => [...l, { msg: "ALERT: Script compromised! Attempting to execute malicious payload...", color: "text-red-400 font-bold" }]);
      
      schedule(() => {
        if (cspEnabled) {
          setLogs(l => [...l, { msg: "BLOCKED: Content Security Policy (CSP) prevented execution of inline script.", color: "text-green-400 font-bold" }]);
          setLogs(l => [...l, { msg: "Network Request to 'evil-hacker.com' blocked by connect-src directive.", color: "text-green-400" }]);
        } else {
          setLogs(l => [...l, { msg: "SUCCESS: Malicious script executed.", color: "text-red-500" }]);
          setLogs(l => [...l, { msg: "Cookie 'session_id=987xyz' transmitted to 'evil-hacker.com'.", color: "text-red-500 font-bold animate-pulse" }]);
        }
      }, 800);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Vault: Extreme Security</h2>
      
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          Most developers know about basic Cross-Site Scripting (XSS). You sanitize your React inputs. But at a massive scale, the real threat is the <strong>Supply Chain Attack</strong> (e.g., the Magecart attacks that hit British Airways).
        </p>
        <p>
          You embed a trusted third-party <code>&lt;script src="analytics.com/tracker.js"&gt;</code>. One day, the analytics company gets hacked. The hackers modify `tracker.js` to scrape the credit card input fields on your checkout page and send the data to their own servers. <em>Your React code is completely secure, but you still got robbed.</em>
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Lock className="text-red-400" /> Supply Chain Attack Simulator
          </h3>
          <div className="flex items-center gap-3">
             <span className="text-xs text-slate-400 font-bold uppercase">CSP Shield:</span>
             <button 
               onClick={() => setCspEnabled(!cspEnabled)}
               className={`w-12 h-6 rounded-full relative transition-colors ${cspEnabled ? 'bg-green-500' : 'bg-slate-700'}`}
             >
               <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${cspEnabled ? 'left-7' : 'left-1'}`}></div>
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col justify-center">
            <p className="text-sm text-slate-400 mb-4">
              Toggle the Content Security Policy (CSP) and simulate a compromised third-party dependency attempting to steal data from the DOM.
            </p>
            <button 
              onClick={simulateAttack}
              className="bg-red-900/40 hover:bg-red-900/80 border border-red-500 text-red-400 font-bold py-3 px-6 rounded transition"
            >
              Simulate Compromised Script
            </button>
          </div>

          <div className="bg-slate-950 rounded border border-slate-800 p-4 font-mono text-xs min-h-[150px] flex flex-col justify-end">
            <div className="text-slate-600 mb-2 border-b border-slate-800 pb-1">// Browser Console</div>
            {logs.map((log, i) => (
              <div key={i} className={`mb-1 ${log.color}`}>{log.msg}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-blue-900/20 border-l-4 border-blue-500 p-5 rounded-r">
          <h4 className="text-blue-300 font-bold text-sm mb-2 flex items-center gap-2">
            <ShieldCheck size={16} /> Content Security Policy (CSP)
          </h4>
          <p className="text-xs text-slate-300 mb-2">
            An HTTP Header that acts as a strict whitelist. The browser will outright refuse to execute scripts, load images, or send network requests to any domain not explicitly listed by the server.
          </p>
          <div className="bg-slate-950 p-2 rounded text-[10px] font-mono text-blue-200 border border-blue-800/50 break-all">
            Content-Security-Policy: default-src 'self'; script-src 'self' https://trusted.com; connect-src 'self' https://api.mine.com;
          </div>
        </div>

        <div className="bg-purple-900/20 border-l-4 border-purple-500 p-5 rounded-r">
          <h4 className="text-purple-300 font-bold text-sm mb-2 flex items-center gap-2">
            <FileCode size={16} /> Subresource Integrity (SRI)
          </h4>
          <p className="text-xs text-slate-300 mb-2">
            How do you trust a CDN? You cryptographically hash the file yourself. You provide the hash in the HTML. The browser downloads the file, hashes it, and if it doesn't match the signature, it refuses to run it.
          </p>
          <div className="bg-slate-950 p-2 rounded text-[10px] font-mono text-purple-200 border border-purple-800/50 break-all">
            &lt;script src="https://cdn.com/lib.js" integrity="sha384-oqVuAfXR..." crossorigin="anonymous"&gt;&lt;/script&gt;
          </div>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// CHAPTER 4: MEMORY
// ==========================================
function MemoryChapter() {
  const [leaking, setLeaking] = useState(false);
  const [nodes, setNodes] = useState(10);

  useEffect(() => {
    let interval;
    if (leaking) interval = setInterval(() => setNodes(n => n + 250), 500);
    return () => clearInterval(interval);
  }, [leaking]);

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Janitor: Garbage Collection</h2>
      <div className="prose prose-invert max-w-none mb-8 text-slate-300">
        <p>
          Memory in V8 is a graph. The Janitor (Garbage Collector) starts at the root (`window`) and traverses every reference. 
          Anything left unmarked is swept away. Memory leaks happen when you accidentally leave a reference attached to the root.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 flex gap-8 items-center">
        <div className="flex-1">
          <h3 className="text-white font-bold mb-2">Detached DOM Elements</h3>
          <p className="text-sm text-slate-400 mb-4">
            A common SPA leak. You remove a component, but a JS Event Listener still holds a reference to its nodes.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => setLeaking(!leaking)}
              className={`px-4 py-2 rounded text-sm font-bold ${leaking ? 'bg-red-600 animate-pulse' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
            >
              {leaking ? 'Stop Leaking' : 'Simulate Memory Leak'}
            </button>
            <button 
              onClick={() => { setLeaking(false); setNodes(10); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-sm font-bold text-white flex items-center gap-2"
            >
              <Trash2 size={16} /> Force GC
            </button>
          </div>
        </div>

        <div className="w-48 h-48 bg-slate-950 border-2 border-slate-800 rounded-full flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-3xl font-bold text-white z-10">{nodes}</div>
          <div className="text-xs text-slate-400 z-10">DOM Nodes Retained</div>
          <div 
            className="absolute bottom-0 left-0 w-full bg-red-900/50 transition-all duration-300 z-0"
            style={{ height: `${Math.min((nodes / 2000) * 100, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER 5: CHECKLIST (UPDATED)
// ==========================================
function ChecklistChapter() {
  const [checkedItems, setCheckedItems] = useState(new Set());

  const categories = [
    {
      title: "Global Architecture & Network",
      items: [
        "Dynamic HTML rendering is pushed to Edge Workers (CDN) to eliminate cross-ocean TTFB latency.",
        "Critical 3rd-party origins are pre-warmed via <link rel=\"preconnect\">.",
        "HTTP/3 (QUIC) is enabled on load balancers to prevent Head-of-Line blocking on mobile networks."
      ]
    },
    {
      title: "Micro-Frontends & API Resiliency",
      items: [
        "Large React monoliths are split into federated modules (Webpack 5) to unblock CI/CD pipelines.",
        "Frontend Circuit Breakers are implemented to gracefully degrade UI when specific microservices fail.",
        "Backend BFF APIs enforce strict Pagination (Cursor-based) to prevent synchronous JSON.stringify() blockages.",
        "GraphQL/ORM resolvers are wrapped in DataLoader to prevent N+1 Database Queries."
      ]
    },
    {
      title: "Main Thread & Real-Time Performance",
      items: [
        "Animations use CSS transform and opacity exclusively to ensure GPU Compositing (skipping Layout).",
        "Long Tasks (>50ms) are yielded via requestIdleCallback or moved to Web Workers.",
        "Real-time requirements use Server-Sent Events (SSE) for unidirectional streams, avoiding heavy WebSocket overhead where unnecessary."
      ]
    },
    {
      title: "Extreme Security & Memory",
      items: [
        "A strict Content Security Policy (CSP) is enforced via HTTP Headers to prevent XSS and Data Exfiltration.",
        "Subresource Integrity (SRI) hashes are applied to all 3rd-party scripts to prevent Supply Chain attacks.",
        "Event listeners are explicitly detached during component teardown to prevent Detached DOM trees."
      ]
    }
  ];

  const toggleCheck = (item) => {
    const next = new Set(checkedItems);
    if (next.has(item)) next.delete(item);
    else next.add(item);
    setCheckedItems(next);
  };

  const totalItems = categories.reduce((acc, cat) => acc + cat.items.length, 0);
  const progress = Math.round((checkedItems.size / totalItems) * 100);

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-4">The Audit: Deep Systems Review</h2>
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl mb-8 shadow-xl sticky top-0 z-10 backdrop-blur-md bg-opacity-90">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Audit Progress</h3>
          <span className="text-2xl font-bold text-blue-400">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="space-y-8">
        {categories.map((category, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-800">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <CheckCircle size={18} className="text-slate-400" /> {category.title}
              </h3>
            </div>
            <div className="p-2">
              {category.items.map((item, itemIdx) => {
                const isChecked = checkedItems.has(item);
                return (
                  <label key={itemIdx} className={`flex items-start gap-3 p-4 cursor-pointer rounded-lg transition-colors hover:bg-slate-800/50 ${isChecked ? 'opacity-50' : ''}`}>
                    <input type="checkbox" checked={isChecked} onChange={() => toggleCheck(item)} className="mt-0.5 w-5 h-5 rounded border-slate-600 text-blue-500 focus:ring-blue-500/50 bg-slate-950" />
                    <span className={`text-sm ${isChecked ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// CHAPTER 6: GLOSSARY & SKETCHES
// ==========================================
function GlossaryChapter() {
  const terms = [
    {
      title: "Head-of-Line (HoL) Blocking (HTTP/2)",
      analogy: "A single-lane train track.",
      definition: "In HTTP/2, all assets are multiplexed over a single TCP connection. Because TCP guarantees strict sequential delivery, if one packet is lost, the OS blocks all subsequent packets until the lost packet is retransmitted.",
      sketch: (
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs flex flex-col gap-3">
          <div className="text-slate-500 mb-1">HTTP/2 TCP Connection (Blocked)</div>
          <div className="flex items-center gap-2 p-2 bg-slate-900 rounded border border-slate-700 w-full overflow-hidden">
            <div className="w-12 h-8 bg-green-500/80 rounded flex items-center justify-center text-white">CSS</div>
            <div className="w-12 h-8 bg-red-500 rounded flex items-center justify-center text-white font-bold animate-pulse">X</div>
            <div className="w-12 h-8 bg-blue-500/30 rounded flex items-center justify-center text-white/50 border border-dashed border-blue-500/50">JS</div>
            <span className="text-red-400 font-bold ml-2">← Stuck waiting!</span>
          </div>
        </div>
      )
    },
    {
      title: "Interaction to Next Paint (INP)",
      analogy: "A busy cashier ignoring you.",
      definition: "The time from when a user interacts (click/tap) to the moment the browser paints the visual feedback. High INP is caused by JavaScript 'Long Tasks' blocking the Main Thread.",
      sketch: (
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs flex flex-col gap-3">
          <div className="flex justify-between text-slate-500 mb-1 border-b border-slate-800 pb-1">
            <span>Event Timeline</span>
            <span className="text-red-400 font-bold">INP: 250ms</span>
          </div>
          <div className="relative pt-4 pb-6 w-full">
            <div className="absolute top-0 left-[5%] flex flex-col items-center z-10 -translate-x-1/2">
              <div className="text-[10px] text-blue-400 font-bold bg-slate-950 px-1">User Clicks</div>
              <div className="h-12 w-[1px] bg-blue-500/50"></div>
            </div>
            <div className="flex h-6 bg-slate-900 rounded border border-slate-700 mt-6 relative w-full">
              <div className="w-[10%] bg-transparent"></div>
              <div className="w-[60%] bg-yellow-600/80 border border-yellow-500 flex items-center justify-center text-white relative">
                 <span className="absolute -top-4 text-[10px] text-yellow-400 whitespace-nowrap">JS Long Task (Blocking)</span>
              </div>
              <div className="w-[20%] bg-purple-500/80 flex items-center justify-center text-white text-[10px]">Render</div>
            </div>
            <div className="absolute top-0 left-[90%] flex flex-col items-center z-10 -translate-x-1/2">
              <div className="text-[10px] text-green-400 font-bold bg-slate-950 px-1">Next Paint</div>
              <div className="h-12 w-[1px] bg-green-500/50"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Frontend Circuit Breaker",
      analogy: "A literal electrical fuse box.",
      definition: "A resiliency pattern that prevents cascading failures. When a downstream microservice repeatedly fails, the circuit 'trips' to an OPEN state, instantly blocking outgoing network requests and serving a cached fallback UI. This protects the user experience and gives the struggling server time to recover without being DDOS'd.",
      sketch: (
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs flex items-center justify-between">
          <div className="flex flex-col items-center z-10">
            <div className="w-10 h-10 bg-blue-900/30 border border-blue-500 rounded flex items-center justify-center text-blue-400 mb-1"><Layout size={20} /></div>
            <span className="text-[10px] text-slate-400">Client UI</span>
          </div>
          <div className="flex-1 flex flex-col items-center px-4 relative z-0">
            {/* Broken wire */}
            <div className="w-full h-[2px] bg-red-500/50 border-dashed border-b border-red-500"></div>
            {/* The Switch */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-slate-900 border-2 border-red-500 rounded-full flex items-center justify-center rotate-45 transition-transform shadow-[0_0_10px_red]">
              <div className="w-6 h-1 bg-red-500 rounded-full"></div>
            </div>
            <span className="text-[10px] font-bold text-red-400 mt-6 bg-slate-950 px-1 z-10">OPEN (Blocked)</span>
          </div>
          <div className="flex flex-col items-center z-10 opacity-50">
            <div className="w-10 h-10 bg-red-900/30 border border-red-500 rounded flex items-center justify-center text-red-400 mb-1"><Server size={20} /></div>
            <span className="text-[10px] text-slate-400">Dead API</span>
          </div>
        </div>
      )
    },
    {
      title: "Edge Worker (V8 Isolate)",
      analogy: "A local franchise instead of the global headquarters.",
      definition: "Serverless code executed at the CDN level (edge) closest to the user. Instead of booting up a heavy Node.js environment in Virginia, they run inside naked V8 Isolates (the core of Chrome) right in the user's city, booting in under 1ms. Perfect for JWT verification, A/B testing, and localized SSR.",
      sketch: (
         <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs flex justify-between items-center relative overflow-hidden">
           <div className="flex flex-col items-center z-10">
             <div className="text-xl mb-1">👤</div>
             <span className="text-[10px] text-slate-400">Tokyo</span>
           </div>
           
           <div className="flex flex-col items-center z-10 bg-green-900/20 border border-green-500/50 p-2 rounded shadow-[0_0_15px_rgba(34,197,94,0.15)]">
             <Cloud className="text-green-400 mb-1 w-5 h-5" />
             <span className="text-[10px] font-bold text-green-400">Edge SSR (10ms)</span>
           </div>
           
           <div className="flex flex-col items-center z-10 opacity-30">
             <Server className="text-slate-500 mb-1 w-5 h-5" />
             <span className="text-[10px] text-slate-500">Origin (140ms)</span>
           </div>
           
           {/* Connections */}
           <div className="absolute left-[40px] top-[30px] w-[calc(50%-65px)] h-[2px] bg-green-500"></div>
           <div className="absolute left-[calc(50%+45px)] top-[30px] w-[calc(50%-85px)] h-[2px] bg-slate-700 border-dashed border-b"></div>
           <span className="absolute right-10 top-2 text-[10px] text-slate-500 italic bg-slate-950 px-1">Bypassed!</span>
         </div>
      )
    },
    {
      title: "Content Security Policy (CSP)",
      analogy: "A VIP guest list at the door.",
      definition: "An HTTP Header that acts as a strict whitelist for the browser. Even if a hacker successfully injects a malicious script tag into your page (XSS), the browser checks the CSP 'guest list'. If the hacker's domain isn't on it, the browser outright refuses to execute the script or send data to it.",
      sketch: (
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-[10px] sm:text-xs">
          <div className="text-slate-500 mb-2">CSP: script-src 'self' https://trusted-analytics.com</div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-slate-900 font-bold text-[10px]">✓</div>
               <span className="text-green-400">&lt;script src="/app.js"&gt; (Allowed: 'self')</span>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-slate-900 font-bold text-[10px]">✓</div>
               <span className="text-green-400">&lt;script src="https://trusted-analytics.com/script.js"&gt; (Allowed)</span>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-[10px]">X</div>
               <span className="text-red-400">&lt;script src="https://evil-hacker.com/steal.js"&gt; (BLOCKED)</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold text-white mb-2">The Lexicon</h2>
      <p className="text-slate-400 mb-8">Glossary of architectural concepts and mental models for deep web learning.</p>
      <div className="grid grid-cols-1 gap-8 mt-8">
        {terms.map((term, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
              <BookOpen size={20} className="text-blue-400" /> {term.title}
            </h3>
            <div className="text-sm text-blue-400 italic mb-4">Analogy: {term.analogy}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-slate-300 leading-relaxed text-sm">{term.definition}</div>
              <div className="flex flex-col justify-center">
                <div className="text-xs text-slate-500 mb-2 uppercase font-bold tracking-wider">Architecture Sketch</div>
                {term.sketch}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DevToolsWindow({ tab, children }) {
  const tabs = ['Elements', 'Console', 'Network', 'Performance', 'Memory'];
  return (
    <div className="wm-devtools-shell w-full rounded-t-lg shadow-2xl border overflow-hidden flex flex-col mt-4">
      <div className="wm-devtools-header flex items-center px-2 py-1 gap-1 overflow-x-auto no-scrollbar">
        <div className="flex gap-1.5 mr-4 px-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        {tabs.map(t => (
          <div key={t} className={`px-3 py-1 text-xs font-sans cursor-default whitespace-nowrap ${t === tab ? 'wm-devtools-tab-active border-b-2' : 'wm-devtools-tab-inactive'}`}>
            {t}
          </div>
        ))}
      </div>
      <div className="flex-1 min-h-[250px]">{children}</div>
    </div>
  );
}
function GlobeIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>;
}
