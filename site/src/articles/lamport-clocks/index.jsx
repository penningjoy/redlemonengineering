import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  GitBranch,
  Lightbulb,
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Ticket,
} from 'lucide-react';
import { ArticleLayout } from '../../components/ArticleLayout';
import { ArticleHero, DemoPanel, LearningCallout, LessonButton, SegmentControl } from '../../components/LearningPrimitives';
import { isValidSection, parseRoute, scrollToSection } from '../../lib/routing';

const articleId = 'lamport-clocks';

function useSectionScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const syncSectionScroll = () => {
      const { sectionId } = parseRoute(window.location.hash);
      if (sectionId && isValidSection(articleId, sectionId)) {
        scrollToSection(sectionId, 'auto');
      }
    };

    syncSectionScroll();
    window.addEventListener('hashchange', syncSectionScroll);

    return () => window.removeEventListener('hashchange', syncSectionScroll);
  }, []);
}

const PROCESSES = [
  { id: 'P1', name: 'P1', fullName: 'Process P1', color: '#3b82f6', lightColor: 'rgba(59, 130, 246, 0.15)' },
  { id: 'P2', name: 'P2', fullName: 'Process P2', color: '#a855f7', lightColor: 'rgba(168, 85, 247, 0.15)' },
  { id: 'P3', name: 'P3', fullName: 'Process P3', color: '#ec4899', lightColor: 'rgba(236, 72, 153, 0.15)' },
];

const INITIAL_EVENTS = [
  { id: 'e1_1', processId: 'P1', type: 'local', logicalClock: 1, label: 'Compute', col: 1 },
  { id: 'e1_2', processId: 'P1', type: 'send', logicalClock: 2, label: 'Send', col: 2, targetProcessId: 'P2', messageId: 'm1' },
  { id: 'e2_1', processId: 'P2', type: 'receive', logicalClock: 3, label: 'Receive', col: 3, sourceEventId: 'e1_2', messageId: 'm1' },
  { id: 'e2_2', processId: 'P2', type: 'local', logicalClock: 4, label: 'Process', col: 4 },
  { id: 'e2_3', processId: 'P2', type: 'send', logicalClock: 5, label: 'Reply', col: 5, targetProcessId: 'P3', messageId: 'm2' },
  { id: 'e3_1', processId: 'P3', type: 'receive', logicalClock: 6, label: 'Receive', col: 6, sourceEventId: 'e2_3', messageId: 'm2' },
  { id: 'e3_2', processId: 'P3', type: 'local', logicalClock: 7, label: 'Commit', col: 7 },
];

const TUTORIAL_STEPS = [
  {
    eventId: 'e1_1',
    title: 'P1 does local work',
    story: 'P1 runs some code on its own — no messages involved. It bumps its counter from 0 to 1.',
    rule: 'Local event',
    formula: 'L = L + 1  →  0 + 1 = 1',
    clocksAfter: { P1: 1, P2: 0, P3: 0 },
  },
  {
    eventId: 'e1_2',
    title: 'P1 sends a message to P2',
    story: 'Before the message leaves, P1 records the send as another local event. Its counter goes 1 → 2. The message carries that number.',
    rule: 'Send event (local to sender)',
    formula: 'L = L + 1  →  1 + 1 = 2',
    clocksAfter: { P1: 2, P2: 0, P3: 0 },
  },
  {
    eventId: 'e2_1',
    title: 'P2 receives the message',
    story: 'P2 was idle (clock 0). The message says the sender was at 2. P2 must end up strictly after both — so it sets L = max(0, 2) + 1 = 3.',
    rule: 'Receive event',
    formula: 'L = max(L, sender) + 1  →  max(0, 2) + 1 = 3',
    clocksAfter: { P1: 2, P2: 3, P3: 0 },
  },
  {
    eventId: 'e2_2',
    title: 'P2 processes the data',
    story: 'Back to normal local work. P2 increments: 3 → 4.',
    rule: 'Local event',
    formula: 'L = L + 1  →  3 + 1 = 4',
    clocksAfter: { P1: 2, P2: 4, P3: 0 },
  },
  {
    eventId: 'e2_3',
    title: 'P2 replies to P3',
    story: 'P2 sends a reply. Another local increment on P2: 4 → 5. The reply carries clock value 5.',
    rule: 'Send event',
    formula: 'L = L + 1  →  4 + 1 = 5',
    clocksAfter: { P1: 2, P2: 5, P3: 0 },
  },
  {
    eventId: 'e3_1',
    title: 'P3 receives the reply',
    story: 'P3 was at 0. The reply says sender was at 5. P3 jumps to max(0, 5) + 1 = 6.',
    rule: 'Receive event',
    formula: 'L = max(L, sender) + 1  →  max(0, 5) + 1 = 6',
    clocksAfter: { P1: 2, P2: 5, P3: 6 },
  },
  {
    eventId: 'e3_2',
    title: 'P3 commits the result',
    story: 'P3 finishes with local work: 6 → 7. Every event now has a logical number. If one event caused another, its number will be lower.',
    rule: 'Local event',
    formula: 'L = L + 1  →  6 + 1 = 7',
    clocksAfter: { P1: 2, P2: 5, P3: 7 },
  },
];

const ANALOGIES = [
  {
    icon: Ticket,
    visual: 'deli',
    title: 'The deli counter',
    mapping: 'Each process is a customer service window with its own "take a number" machine.',
    insight:
      'Every local action tears off the next ticket. You don\'t need to know what time it is — you just need to know this action came after the last one at this window.',
  },
  {
    icon: MessageSquare,
    visual: 'letter',
    title: 'A letter in the mail',
    mapping: 'When P1 sends a message, it stamps the envelope with its current ticket number before dropping it in the mail.',
    insight:
      'When P2 opens the letter, it reads that stamp and says: "Whoever sent this was already at ticket 5, so I must be at least at 6 now." Causality travels inside the envelope.',
  },
  {
    icon: GitBranch,
    visual: 'diary',
    title: 'Three parallel diaries',
    mapping: 'Each computer keeps its own diary, numbering entries 1, 2, 3… When it hears news from another diary, it catches up before writing its next entry.',
    insight:
      'The diaries will never perfectly agree on "what time it was." But they can agree on a consistent story: if A influenced B, A\'s entry number will always be lower than B\'s.',
  },
];

function Formula({ children }) {
  return <span className="font-mono text-indigo-300">{children}</span>;
}

function StoryboardFrame({ label, children }) {
  return (
    <div className="rl-story-frame">
      <svg viewBox="0 0 240 150" role="img" aria-label={label} className="rl-story-svg">
        {children}
      </svg>
      <span>{label}</span>
    </div>
  );
}

function Person({ x, y, color = 'var(--wm-accent)' }) {
  return (
    <g className="rl-story-person" transform={`translate(${x} ${y})`}>
      <path d="M -24 22 C -20 -11 20 -11 24 22 Z" fill={color} opacity="0.62" />
      <circle cx="0" cy="-20" r="17" fill={color} opacity="0.98" />
      <circle cx="-6" cy="-23" r="2.2" fill="var(--wm-panel-strong)" />
      <circle cx="6" cy="-23" r="2.2" fill="var(--wm-panel-strong)" />
      <path d="M -6 -15 Q 0 -10 7 -15" fill="none" stroke="var(--wm-panel-strong)" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function StoryArrow({ x1 = 104, y1 = 56, x2 = 134, y2 = 56 }) {
  return (
    <g stroke="var(--wm-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${x1} ${y1} L ${x2} ${y2}`} />
      <path d={`M ${x2 - 8} ${y2 - 7} L ${x2} ${y2} L ${x2 - 8} ${y2 + 7}`} />
    </g>
  );
}

function DeliStoryboard() {
  return (
    <div className="rl-storyboard" aria-label="Deli counter storyboard">
      <StoryboardFrame label="Take 1">
        <rect x="20" y="98" width="200" height="24" rx="9" fill="var(--wm-panel-muted)" />
        <rect x="124" y="30" width="72" height="52" rx="10" fill="var(--wm-accent-soft)" stroke="var(--wm-accent)" strokeWidth="4" />
        <text x="160" y="66" textAnchor="middle" className="rl-story-number">1</text>
        <Person x="64" y="94" color="#60a5fa" />
      </StoryboardFrame>
      <StoryboardFrame label="Take 2">
        <rect x="20" y="98" width="200" height="24" rx="9" fill="var(--wm-panel-muted)" />
        <rect x="124" y="30" width="72" height="52" rx="10" fill="var(--wm-accent-soft)" stroke="var(--wm-accent)" strokeWidth="4" />
        <text x="160" y="66" textAnchor="middle" className="rl-story-number">2</text>
        <Person x="66" y="94" color="#a855f7" />
      </StoryboardFrame>
      <StoryboardFrame label="Numbers keep order">
        <rect x="45" y="50" width="46" height="58" rx="7" fill="var(--wm-panel)" stroke="var(--wm-panel-border-strong)" strokeWidth="3" />
        <rect x="98" y="42" width="46" height="66" rx="7" fill="var(--wm-panel)" stroke="var(--wm-accent)" strokeWidth="3" />
        <rect x="151" y="34" width="46" height="74" rx="7" fill="var(--wm-panel)" stroke="var(--wm-success)" strokeWidth="3" />
        <text x="68" y="88" textAnchor="middle" className="rl-story-ticket">1</text>
        <text x="121" y="86" textAnchor="middle" className="rl-story-ticket">2</text>
        <text x="174" y="84" textAnchor="middle" className="rl-story-ticket">3</text>
      </StoryboardFrame>
    </div>
  );
}

function LetterStoryboard() {
  return (
    <div className="rl-storyboard" aria-label="Letter in the mail storyboard">
      <StoryboardFrame label="Stamp L=2">
        <Person x="64" y="96" color="#60a5fa" />
        <rect x="126" y="42" width="78" height="52" rx="8" fill="var(--wm-panel)" stroke="var(--wm-accent)" strokeWidth="4" />
        <path d="M 131 48 L 165 76 L 199 48" fill="none" stroke="var(--wm-accent)" strokeWidth="4" />
        <text x="165" y="87" textAnchor="middle" className="rl-story-small">L=2</text>
      </StoryboardFrame>
      <StoryboardFrame label="Message carries L=2">
        <Person x="54" y="96" color="#60a5fa" />
        <Person x="190" y="96" color="#a855f7" />
        <rect x="98" y="48" width="48" height="32" rx="6" fill="var(--wm-panel)" stroke="var(--wm-accent)" strokeWidth="4" />
        <StoryArrow x1={98} y1={64} x2={174} y2={64} />
      </StoryboardFrame>
      <StoryboardFrame label="Write max + 1">
        <Person x="58" y="96" color="#60a5fa" />
        <Person x="184" y="96" color="#a855f7" />
        <rect x="92" y="38" width="72" height="46" rx="8" fill="var(--wm-panel)" stroke="var(--wm-accent)" strokeWidth="4" />
        <text x="128" y="67" textAnchor="middle" className="rl-story-small">max + 1</text>
        <text x="184" y="132" textAnchor="middle" className="rl-story-number">3</text>
      </StoryboardFrame>
    </div>
  );
}

function DiaryStoryboard() {
  return (
    <div className="rl-storyboard" aria-label="Parallel diaries storyboard">
      <StoryboardFrame label="Separate logs">
        <rect x="42" y="34" width="44" height="76" rx="7" fill="var(--wm-panel)" stroke="#60a5fa" strokeWidth="3" />
        <rect x="98" y="34" width="44" height="76" rx="7" fill="var(--wm-panel)" stroke="#a855f7" strokeWidth="3" />
        <rect x="154" y="34" width="44" height="76" rx="7" fill="var(--wm-panel)" stroke="#ec4899" strokeWidth="3" />
        <path d="M 52 52 H 76 M 52 66 H 74 M 52 80 H 70" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
        <path d="M 108 52 H 132 M 108 66 H 126" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
        <path d="M 164 52 H 188" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      </StoryboardFrame>
      <StoryboardFrame label="Read another log">
        <rect x="44" y="38" width="52" height="72" rx="7" fill="var(--wm-panel)" stroke="#60a5fa" strokeWidth="3" />
        <rect x="148" y="38" width="52" height="72" rx="7" fill="var(--wm-panel)" stroke="#a855f7" strokeWidth="3" />
        <StoryArrow x1={100} y1={74} x2={142} y2={74} />
        <text x="70" y="82" textAnchor="middle" className="rl-story-number">5</text>
        <text x="174" y="82" textAnchor="middle" className="rl-story-number">?</text>
      </StoryboardFrame>
      <StoryboardFrame label="Write after it">
        <rect x="56" y="28" width="116" height="88" rx="10" fill="var(--wm-panel)" stroke="var(--wm-panel-border-strong)" strokeWidth="3" />
        <path d="M 78 54 H 146 M 78 72 H 138 M 78 90 H 150" stroke="var(--wm-muted)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="176" cy="100" r="24" fill="var(--wm-success)" opacity="0.16" />
        <text x="176" y="108" textAnchor="middle" className="rl-story-number">6</text>
      </StoryboardFrame>
    </div>
  );
}

function AnalogyStoryboard({ type }) {
  if (type === 'letter') {
    return <LetterStoryboard />;
  }

  if (type === 'diary') {
    return <DiaryStoryboard />;
  }

  return <DeliStoryboard />;
}

function AnalogyCard({ icon, visual, title, mapping, insight }) {
  const Icon = icon;

  return (
    <div className="rl-analogy-panel wm-surface rounded-xl border p-4">
      <AnalogyStoryboard type={visual} />
      <div className="rl-analogy-copy">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="wm-heading text-base font-semibold">{title}</h3>
        </div>
        <p className="wm-muted mb-3 text-sm leading-relaxed">{mapping}</p>
        <p className="text-sm leading-relaxed text-indigo-200/80">{insight}</p>
      </div>
    </div>
  );
}

function getEventCoordinates(ev) {
  const processIndex = PROCESSES.findIndex((p) => p.id === ev.processId);
  return { x: 120 + ev.col * 72, y: 52 + processIndex * 96 };
}

function getProcessClocks(events) {
  const clocks = { P1: 0, P2: 0, P3: 0 };
  for (const ev of events) {
    clocks[ev.processId] = ev.logicalClock;
  }
  return clocks;
}

function EventNode({ ev, proc, isHighlighted, isDimmed }) {
  const { x } = getEventCoordinates(ev);
  const typeIcon = ev.type === 'send' ? '↑' : ev.type === 'receive' ? '↓' : '•';

  return (
    <div
      className={`absolute z-20 flex flex-col items-center transition-all duration-300 ${
        isDimmed ? 'opacity-30' : 'opacity-100'
      }`}
      style={{ left: x - 28, top: -4 }}
    >
      <div
        className={`flex h-14 w-14 flex-col items-center justify-center rounded-xl border-2 font-mono text-white shadow-lg transition-all ${
          isHighlighted ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-950 scale-110' : ''
        }`}
        style={{ borderColor: proc.color, backgroundColor: isHighlighted ? `${proc.color}22` : '#0f172a' }}
      >
        <span className="text-[9px] font-sans uppercase tracking-wide text-slate-400">{typeIcon}</span>
        <span className="text-base font-bold leading-none">{ev.logicalClock}</span>
      </div>
      <span
        className="mt-1 max-w-[72px] truncate text-center text-[10px] font-medium"
        style={{ color: proc.color }}
      >
        {ev.label}
      </span>
    </div>
  );
}

function SpaceTimeDiagram({ events, visibleEventIds, highlightEventId, activeFlight, showTimeAxis = true }) {
  const maxCol = Math.max(...events.map((e) => e.col), 7);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/50 p-3">
      <div className="relative min-w-[600px] pb-4">
        {showTimeAxis && (
          <div className="relative mb-2 ml-[120px] flex" style={{ width: maxCol * 72 }}>
            {Array.from({ length: maxCol }, (_, i) => (
              <div key={i} className="flex w-[72px] shrink-0 justify-center text-[9px] font-mono text-slate-600">
                t{i + 1}
              </div>
            ))}
          </div>
        )}

        <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 10 }}>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
            <marker id="arrow-active" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8" />
            </marker>
          </defs>

          {events
            .filter((e) => e.type === 'send' && visibleEventIds.has(e.id))
            .map((sendEv) => {
              const receiveEv = events.find(
                (r) =>
                  r.type === 'receive' &&
                  visibleEventIds.has(r.id) &&
                  (r.messageId === sendEv.messageId || r.sourceEventId === sendEv.id),
              );
              if (!receiveEv) return null;
              const pA = getEventCoordinates(sendEv);
              const pB = getEventCoordinates(receiveEv);
              const isActive = highlightEventId === sendEv.id || highlightEventId === receiveEv.id;
              return (
                <g key={sendEv.id}>
                  <path
                    d={`M ${pA.x} ${pA.y} L ${pB.x} ${pB.y}`}
                    fill="none"
                    stroke={isActive ? '#818cf8' : '#475569'}
                    strokeWidth={isActive ? 2 : 1.5}
                    strokeDasharray="5 4"
                    markerEnd={isActive ? 'url(#arrow-active)' : 'url(#arrow)'}
                  />
                  <text
                    x={(pA.x + pB.x) / 2}
                    y={(pA.y + pB.y) / 2 - 8}
                    textAnchor="middle"
                    className="fill-slate-500 text-[9px] font-sans"
                  >
                    msg (L={sendEv.logicalClock})
                  </text>
                </g>
              );
            })}

          {PROCESSES.map((proc) => {
            const procEvents = events
              .filter((e) => e.processId === proc.id && visibleEventIds.has(e.id))
              .sort((a, b) => a.col - b.col);
            return procEvents.map((ev, idx) => {
              if (idx === procEvents.length - 1) return null;
              const pA = getEventCoordinates(ev);
              const pB = getEventCoordinates(procEvents[idx + 1]);
              return (
                <line
                  key={`${ev.id}-line`}
                  x1={pA.x}
                  y1={pA.y}
                  x2={pB.x}
                  y2={pB.y}
                  stroke={proc.color}
                  strokeWidth="2"
                  strokeOpacity="0.4"
                />
              );
            });
          })}

          {activeFlight && (
            <circle r="6" fill="#6366f1" cx={activeFlight.startX} cy={activeFlight.startY}>
              <animateTransform
                attributeName="transform"
                type="translate"
                from="0,0"
                to={`${activeFlight.endX - activeFlight.startX},${activeFlight.endY - activeFlight.startY}`}
                dur="0.9s"
                fill="freeze"
              />
            </circle>
          )}
        </svg>

        <div className="relative space-y-[96px] py-4">
          {PROCESSES.map((proc) => (
            <div key={proc.id} className="relative flex h-12 items-center">
              <div
                className="absolute left-0 z-20 flex h-10 w-[108px] items-center gap-2 rounded-lg border border-slate-800 px-2.5 text-xs font-semibold"
                style={{ background: `linear-gradient(135deg, ${proc.lightColor}, rgba(15,23,42,0.95))` }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: proc.color }} />
                {proc.fullName}
              </div>
              <div className="absolute left-[108px] right-0 h-px bg-slate-800" />
              {events
                .filter((e) => e.processId === proc.id && visibleEventIds.has(e.id))
                .map((ev) => (
                  <EventNode
                    key={ev.id}
                    ev={ev}
                    proc={proc}
                    isHighlighted={highlightEventId === ev.id}
                    isDimmed={!!highlightEventId && highlightEventId !== ev.id}
                  />
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LamportClocksArticle() {
  const [mode, setMode] = useState('tutorial');
  const [tutorialStep, setTutorialStep] = useState(0);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [nextCol, setNextCol] = useState(8);
  const [msgSender, setMsgSender] = useState('P1');
  const [msgReceiver, setMsgReceiver] = useState('P2');
  const [activeFlight, setActiveFlight] = useState(null);
  const [anomalyDemo, setAnomalyDemo] = useState(null);
  const [lastAction, setLastAction] = useState(null);

  const currentTutorial = TUTORIAL_STEPS[tutorialStep];
  const tutorialVisibleIds = useMemo(
    () => new Set(TUTORIAL_STEPS.slice(0, tutorialStep + 1).map((s) => s.eventId)),
    [tutorialStep],
  );

  const totalOrderedEvents = useMemo(
    () =>
      [...events].sort((a, b) => {
        if (a.logicalClock !== b.logicalClock) return a.logicalClock - b.logicalClock;
        return a.processId.localeCompare(b.processId);
      }),
    [events],
  );

  const playgroundClocks = getProcessClocks(events);

  const runAnomalyDemo = () => {
    setAnomalyDemo({ sent: 115.2, received: 102.1 });
  };

  const resetPlayground = () => {
    setEvents(INITIAL_EVENTS);
    setNextCol(8);
    setActiveFlight(null);
    setLastAction(null);
  };

  const sendMessage = () => {
    if (msgSender === msgReceiver || activeFlight) return;

    const msgId = `m_${Date.now()}`;
    const sendEventId = `e_send_${Date.now()}`;
    const recvEventId = `e_recv_${Date.now() + 1}`;

    const senderEvents = events.filter((e) => e.processId === msgSender);
    const senderPrevClock =
      senderEvents.length > 0 ? Math.max(...senderEvents.map((e) => e.logicalClock)) : 0;
    const senderClock = senderPrevClock + 1;

    const sendEvent = {
      id: sendEventId,
      processId: msgSender,
      type: 'send',
      logicalClock: senderClock,
      label: 'Send',
      col: nextCol,
      targetProcessId: msgReceiver,
      messageId: msgId,
    };

    const senderIndex = PROCESSES.findIndex((p) => p.id === msgSender);
    const receiverIndex = PROCESSES.findIndex((p) => p.id === msgReceiver);

    setEvents((prev) => [...prev, sendEvent]);
    setLastAction({
      title: `${msgSender} sends to ${msgReceiver}`,
      story: `Send is a local event on ${msgSender}. Counter goes ${senderPrevClock} → ${senderClock}.`,
      formula: `L = L + 1  →  ${senderPrevClock} + 1 = ${senderClock}`,
    });
    setNextCol((prev) => prev + 1);
    setActiveFlight({
      startX: 120 + nextCol * 72,
      startY: 52 + senderIndex * 96,
      endX: 120 + (nextCol + 1) * 72,
      endY: 52 + receiverIndex * 96,
    });

    setTimeout(() => {
      setEvents((prev) => {
        const receiverEvents = prev.filter((e) => e.processId === msgReceiver);
        const receiverPrev =
          receiverEvents.length > 0 ? Math.max(...receiverEvents.map((e) => e.logicalClock)) : 0;
        const recvClock = Math.max(receiverPrev, senderClock) + 1;
        const sendCol = prev.find((e) => e.id === sendEventId)?.col ?? nextCol;

        setLastAction({
          title: `${msgReceiver} receives the message`,
          story: `${msgReceiver} was at ${receiverPrev}. Message carried sender clock ${senderClock}. Receive must be strictly after both.`,
          formula: `L = max(${receiverPrev}, ${senderClock}) + 1 = ${recvClock}`,
        });

        return [
          ...prev,
          {
            id: recvEventId,
            processId: msgReceiver,
            type: 'receive',
            logicalClock: recvClock,
            label: 'Receive',
            col: sendCol + 1,
            sourceEventId: sendEventId,
            messageId: msgId,
          },
        ];
      });
      setNextCol((prev) => prev + 1);
      setActiveFlight(null);
    }, 900);
  };

  useSectionScroll();

  return (
    <ArticleLayout articleId={articleId}>
      <div className="space-y-10">
        <section id="intro" className="rl-section-block !mt-0 !border-t-0 !pt-0 space-y-4">
          <ArticleHero
            eyebrow="Lamport, 1978 - explained simply"
            icon={BookOpen}
            title="Ordering Events Without a Shared Clock"
            dek="If computers talk to each other and none of them share a reliable clock, how do you know what happened first?"
          />
          <p className="wm-muted text-sm leading-relaxed">
            His paper, &quot;Time, Clocks, and the Ordering of Events in a Distributed System,&quot; showed that you
            don&apos;t actually need real time. You just need a consistent way to number events so that cause always
            comes before effect. That numbering scheme is what we now call a <strong className="wm-heading">Lamport clock</strong>.
          </p>
          <LearningCallout tone="insight" title="The whole idea">
            A Lamport clock is not a clock. It is a counter that makes cause come before effect.
          </LearningCallout>
        </section>

        <section id="problem" className="scroll-mt-20 wm-surface space-y-4 rounded-xl border p-5">
          <h2 className="wm-heading text-lg font-semibold">The problem Lamport was solving</h2>
          <p className="wm-muted text-sm leading-relaxed">
            Imagine three offices in New York, London, and Tokyo. Each has a wall clock, but they drift — one runs fast,
            one runs slow. Alice in New York emails Bob in London: &quot;The budget is approved.&quot; Bob replies:
            &quot;Got it.&quot;
          </p>
          <p className="wm-muted text-sm leading-relaxed">
            If you sort their emails by wall-clock timestamp, Bob&apos;s reply might appear to arrive <em>before</em>{' '}
            Alice&apos;s original message. The timestamps lie. You cannot trust physical clocks to tell you what caused
            what.
          </p>
          <p className="wm-muted text-sm leading-relaxed">
            Lamport&apos;s insight: stop asking <em>&quot;when did this happen?&quot;</em> and start asking{' '}
            <em>&quot;did this event influence that one?&quot;</em> He called this relationship{' '}
            <strong className="wm-heading">happened-before</strong> (written <Formula>a → b</Formula>).
          </p>

          <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4 text-sm">
            <p className="wm-heading mb-2 font-medium">Happened-before, in everyday terms</p>
            <ul className="wm-muted space-y-2 text-xs leading-relaxed">
              <li>
                <strong className="wm-heading">Same person, same room:</strong> if Alice writes email #3 and then email
                #4, email #3 happened-before #4.
              </li>
              <li>
                <strong className="wm-heading">A message connects them:</strong> if Alice sends an email and Bob reads
                it, Alice&apos;s send happened-before Bob&apos;s read.
              </li>
              <li>
                <strong className="wm-heading">It chains:</strong> if A influenced B, and B influenced C, then A
                influenced C — even if A and C never talked directly.
              </li>
            </ul>
          </div>
        </section>

        <section id="wall-clocks" className="scroll-mt-20 wm-surface rounded-xl border p-5">
          <h2 className="wm-heading mb-2 text-lg font-semibold">Why wall clocks fail</h2>
          <p className="wm-muted mb-4 text-sm leading-relaxed">
            This is exactly the scenario Lamport was worried about. Physical clocks drift, so timestamp-based ordering
            can contradict cause and effect.
          </p>
          <button
            type="button"
            onClick={runAnomalyDemo}
            className="rl-button rl-button-primary rl-button-sm"
          >
            <Clock className="h-3.5 w-3.5" />
            Show a broken wall-clock ordering
          </button>
          {anomalyDemo && (
            <div className="mt-4 space-y-2">
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                <span className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <strong>Wall clock:</strong> P1 sent at {anomalyDemo.sent.toFixed(1)}, P2 received at{' '}
                    {anomalyDemo.received.toFixed(1)} — the receive timestamp is <em>earlier</em> than the send. Time
                    went backwards.
                  </span>
                </span>
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                <strong>Lamport clock:</strong> the send gets L=2, the receive gets L=3. The receive is always numbered
                after the send, regardless of what any wall clock says.
              </div>
            </div>
          )}
        </section>

        <section id="analogies" className="scroll-mt-20 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-400" />
            <h2 className="wm-heading text-lg font-semibold">Analogies to map it in your head</h2>
          </div>
          <p className="wm-muted text-sm leading-relaxed">
            Lamport clocks are abstract, but the idea is familiar. Pick whichever picture sticks:
          </p>
          <div className="grid gap-4">
            {ANALOGIES.map((a) => (
              <AnalogyCard key={a.title} {...a} />
            ))}
          </div>
        </section>

        <section id="algorithm" className="scroll-mt-20 wm-surface space-y-4 rounded-xl border p-5">
          <h2 className="wm-heading text-lg font-semibold">Lamport&apos;s fix: a counter, not a clock</h2>
          <p className="wm-muted text-sm leading-relaxed">
            Each process (each computer, each office) keeps a single integer counter starting at 0. Every time something
            happens, it updates that counter using two simple rules:
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
              <p className="wm-heading mb-1 text-sm font-medium">Rule 1 — Something happens locally</p>
              <p className="wm-muted mb-2 text-xs leading-relaxed">
                The process does work on its own (compute, write to disk, send a message). It increments its counter by
                1. Like tearing off the next ticket at the deli.
              </p>
              <Formula>L = L + 1</Formula>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
              <p className="wm-heading mb-1 text-sm font-medium">Rule 2 — A message arrives</p>
              <p className="wm-muted mb-2 text-xs leading-relaxed">
                The message carries the sender&apos;s counter inside. The receiver looks at both numbers, takes the
                bigger one, and increments. It refuses to write an entry number lower than what the sender already had.
              </p>
              <Formula>L = max(L, sender) + 1</Formula>
            </div>
          </div>

          <p className="wm-muted text-sm leading-relaxed">
            That&apos;s the entire algorithm. No central coordinator, no GPS time sync, no NTP. Just counters and
            message stamps.
          </p>

          <div className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 p-4">
            <p className="wm-heading mb-2 text-sm font-medium">What you get — and what you don&apos;t</p>
            <div className="grid gap-3 text-xs leading-relaxed sm:grid-cols-2">
              <div>
                <p className="mb-1 font-medium text-emerald-300">Guaranteed</p>
                <p className="wm-muted">
                  If event A causally influenced B, then A&apos;s Lamport number is always less than B&apos;s. Send
                  always gets a lower number than receive.
                </p>
              </div>
              <div>
                <p className="mb-1 font-medium text-amber-300">Not guaranteed</p>
                <p className="wm-muted">
                  The reverse is not true. If A&apos;s number is lower than B&apos;s, that does not prove A caused B.
                  Lamport clocks preserve causality; they do not discover every causal relationship.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="interactive" className="scroll-mt-20 space-y-4">
          <div className="space-y-2">
            <h2 className="wm-heading text-xl font-bold">See it in action</h2>
            <p className="wm-muted text-sm leading-relaxed">
              Now that you have the mental model, walk through a concrete example. Three processes exchange messages;
              watch how the counters update at each step.
            </p>
          </div>

          <DemoPanel
            eyebrow="Guided model"
            title="Interactive diagram"
            icon={GitBranch}
            actions={
              <SegmentControl
                ariaLabel="Diagram mode"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'tutorial', label: 'Guided tour' },
                  { value: 'playground', label: 'Playground' },
                ]}
              />
            }
          >
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
            <h3 className="wm-subtle mb-2 text-[10px] font-bold uppercase tracking-wider">Reading the diagram</h3>
            <ul className="wm-muted grid gap-2 text-xs leading-relaxed sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <span className="inline-block h-3 w-8 rounded border-2 border-blue-500 bg-slate-900" />
                <span>
                  <strong className="wm-heading">Boxes</strong> — events; the number is the logical clock
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block h-0.5 w-8 bg-purple-500/60" />
                <span>
                  <strong className="wm-heading">Solid lines</strong> — time passing within one process
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block h-0 w-8 border-t-2 border-dashed border-slate-500" />
                <span>
                  <strong className="wm-heading">Dashed arrows</strong> — messages (label shows sender&apos;s L)
                </span>
              </li>
            </ul>
          </div>

          <LearningCallout tone="insight" title="How to use this diagram">
            Start with the guided tour, then switch to the playground once the two clock rules feel mechanical.
          </LearningCallout>

          {mode === 'tutorial' ? (
            <>
              <div className="flex items-center justify-between gap-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-3">
                <LessonButton
                  type="button"
                  onClick={() => setTutorialStep((s) => Math.max(0, s - 1))}
                  disabled={tutorialStep === 0}
                  variant="secondary"
                  size="sm"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back
                </LessonButton>
                <div className="text-center">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    Step {tutorialStep + 1} of {TUTORIAL_STEPS.length}
                  </div>
                  <div className="wm-heading text-sm font-semibold">{currentTutorial.title}</div>
                </div>
                <LessonButton
                  type="button"
                  onClick={() => setTutorialStep((s) => Math.min(TUTORIAL_STEPS.length - 1, s + 1))}
                  disabled={tutorialStep === TUTORIAL_STEPS.length - 1}
                  variant="secondary"
                  size="sm"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </LessonButton>
              </div>

              <SpaceTimeDiagram
                events={INITIAL_EVENTS}
                visibleEventIds={tutorialVisibleIds}
                highlightEventId={currentTutorial.eventId}
              />

              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                  <p className="wm-muted text-sm leading-relaxed">{currentTutorial.story}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-slate-800 px-2 py-1 font-medium text-slate-300">
                      Rule: {currentTutorial.rule}
                    </span>
                    <span className="font-mono text-indigo-300">{currentTutorial.formula}</span>
                  </div>
                </div>

                <div className="flex min-w-[140px] flex-col gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Clocks now</div>
                  {PROCESSES.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                        {p.name}
                      </span>
                      <span className="font-mono font-bold text-white">{currentTutorial.clocksAfter[p.id]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {tutorialStep === TUTORIAL_STEPS.length - 1 && (
                <LessonButton
                  type="button"
                  onClick={() => {
                    setMode('playground');
                    resetPlayground();
                  }}
                  variant="primary"
                  className="w-full"
                >
                  <Play className="h-4 w-4" />
                  Try it yourself in the playground
                  <ArrowRight className="h-4 w-4" />
                </LessonButton>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-3">
                {PROCESSES.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-xs"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-400">{p.name}</span>
                    <span className="font-mono font-bold text-white">L={playgroundClocks[p.id]}</span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={resetPlayground}
                  className="ml-auto flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <SpaceTimeDiagram
                events={events}
                visibleEventIds={new Set(events.map((e) => e.id))}
                highlightEventId={lastAction ? events[events.length - 1]?.id : null}
                activeFlight={activeFlight}
              />

              {lastAction && (
                <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-3">
                  <div className="wm-heading mb-1 text-sm font-semibold">{lastAction.title}</div>
                  <p className="wm-muted mb-2 text-xs leading-relaxed">{lastAction.story}</p>
                  <span className="font-mono text-xs text-indigo-300">{lastAction.formula}</span>
                </div>
              )}

              <div className="flex flex-wrap items-end gap-2">
                <div className="min-w-[100px] flex-1">
                  <label className="wm-subtle mb-1 block text-[10px] font-bold uppercase">From</label>
                  <select
                    value={msgSender}
                    onChange={(e) => setMsgSender(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs"
                  >
                    {PROCESSES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="min-w-[100px] flex-1">
                  <label className="wm-subtle mb-1 block text-[10px] font-bold uppercase">To</label>
                  <select
                    value={msgReceiver}
                    onChange={(e) => setMsgReceiver(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs"
                  >
                    {PROCESSES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={sendMessage}
                  disabled={msgSender === msgReceiver || !!activeFlight}
                  className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:bg-slate-700"
                >
                  <Send className="h-3.5 w-3.5" />
                  {activeFlight ? 'Sending…' : 'Send message'}
                </button>
              </div>

              <div>
                <h3 className="wm-subtle mb-1 text-[10px] font-bold uppercase tracking-wider">
                  One agreed ordering
                </h3>
                <p className="wm-muted mb-2 text-xs">
                  Sort by logical clock, then break ties by process ID. This gives a useful shared order, but it is a
                  convention, not proof that every earlier item caused every later one.
                </p>
                <div className="max-h-36 space-y-1 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 p-2">
                  {totalOrderedEvents.map((ev, i) => {
                    const proc = PROCESSES.find((p) => p.id === ev.processId);
                    return (
                      <div
                        key={ev.id}
                        className="flex items-center justify-between rounded border border-slate-800/80 bg-slate-900/50 px-2 py-1 text-[11px]"
                      >
                        <span className="flex items-center gap-2 truncate text-slate-300">
                          <span className="font-mono text-slate-500">#{i + 1}</span>
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: proc?.color }} />
                          {ev.label}
                          <span className="text-slate-500">on {ev.processId}</span>
                        </span>
                        <span className="font-mono text-indigo-300">L={ev.logicalClock}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
          </DemoPanel>
        </section>

        <section id="uses" className="scroll-mt-20 space-y-4">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-indigo-400" />
            <h2 className="wm-heading text-lg font-semibold">Where this shows up</h2>
          </div>
          <p className="wm-muted text-sm leading-relaxed">
            Lamport clocks are a small idea with a long shadow. They show up whenever a system needs a reasonable story
            about event order without trusting one machine&apos;s physical clock.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              'Ordering distributed logs from several machines',
              'Reasoning about replicated databases and state machines',
              'Debugging message queues and event-driven services',
              'Understanding why vector clocks were invented',
            ].map((item) => (
              <div key={item} className="rounded-lg border border-slate-800 bg-slate-950/45 p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
          <LearningCallout tone="warning" title="The boundary">
            Lamport clocks solve causal ordering. They do not tell real time, and they do not tell whether two events
            were truly concurrent. For that sharper question, you eventually meet vector clocks.
          </LearningCallout>
        </section>

        <p className="wm-subtle border-t border-slate-800 pt-6 text-center text-xs">
          Based on &quot;Time, Clocks, and the Ordering of Events in a Distributed System&quot; (Lamport, 1978).
        </p>
      </div>
    </ArticleLayout>
  );
}
