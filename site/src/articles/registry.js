export const webMasterySections = [
  { id: 'prelude', title: 'The Prelude', shortTitle: 'Prelude' },
  { id: 'network', title: 'Network & Delivery', shortTitle: 'Network' },
  { id: 'webapi', title: 'Web API Performance', shortTitle: 'Web APIs' },
  { id: 'edge', title: 'Edge Computing', shortTitle: 'Edge' },
  { id: 'render', title: 'Rendering Pipeline', shortTitle: 'Rendering' },
  { id: 'v8', title: 'V8 & Event Loop', shortTitle: 'V8' },
  { id: 'wasm', title: 'WebAssembly', shortTitle: 'Wasm' },
  { id: 'apis', title: 'Native Browser APIs', shortTitle: 'Browser APIs' },
  { id: 'mfe', title: 'Micro-Frontends', shortTitle: 'MFE' },
  { id: 'resiliency', title: 'Resiliency', shortTitle: 'Resiliency' },
  { id: 'realtime', title: 'Real-time Protocols', shortTitle: 'Real-time' },
  { id: 'security', title: 'Security', shortTitle: 'Security' },
  { id: 'memory', title: 'Garbage Collection', shortTitle: 'Memory' },
  { id: 'checklist', title: 'Deep Review Checklist', shortTitle: 'Checklist' },
  { id: 'glossary', title: 'Glossary & Sketches', shortTitle: 'Glossary' },
];

export const lamportSections = [
  { id: 'intro', title: 'Ordering Without a Clock', shortTitle: 'Introduction' },
  { id: 'problem', title: 'The Problem', shortTitle: 'Problem' },
  { id: 'wall-clocks', title: 'Why Wall Clocks Fail', shortTitle: 'Wall Clocks' },
  { id: 'analogies', title: 'Everyday Analogies', shortTitle: 'Analogies' },
  { id: 'algorithm', title: 'The Algorithm', shortTitle: 'Algorithm' },
  { id: 'interactive', title: 'Interactive Demo', shortTitle: 'Demo' },
  { id: 'uses', title: 'Where This Shows Up', shortTitle: 'Uses' },
];

export const articles = [
  {
    id: 'webmastery',
    title: 'Web Mastery',
    subtitle: 'Browser & web platform internals',
    description:
      'A tour through network delivery, browser engines, rendering, APIs, security, and architecture, with diagrams for the parts worth seeing.',
    path: '#/webmastery',
    tag: 'Systems',
    difficulty: 'Advanced',
    readingTime: '70 min',
    promise: 'Follow the path from a URL to a server, through JavaScript, and finally to a painted pixel.',
    outcomes: [
      'Trace the request and rendering pipeline',
      'Spot API, runtime, and memory bottlenecks',
      'Return with a practical review checklist',
    ],
    sections: webMasterySections,
  },
  {
    id: 'lamport-clocks',
    title: 'Lamport Clocks',
    subtitle: 'Distributed event ordering',
    description:
      'A gentle reading of Leslie Lamport’s 1978 idea, with analogies, two rules, and a small space-time diagram.',
    path: '#/lamport-clocks',
    tag: 'Distributed Systems',
    difficulty: 'Intermediate',
    readingTime: '18 min',
    promise: 'Build an intuition for ordering events when wall-clock time cannot be trusted.',
    outcomes: [
      'Explain happened-before in plain language',
      'Use the two Lamport clock rules',
      'See why logical clocks avoid broken timestamp order',
    ],
    sections: lamportSections,
  },
];

export function getArticleById(articleId) {
  return articles.find((article) => article.id === articleId) ?? null;
}
