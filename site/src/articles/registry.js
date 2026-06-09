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
  { id: 'analogies', title: 'Everyday Analogies', shortTitle: 'Analogies' },
  { id: 'algorithm', title: 'The Algorithm', shortTitle: 'Algorithm' },
  { id: 'wall-clocks', title: 'Why Wall Clocks Fail', shortTitle: 'Wall Clocks' },
  { id: 'interactive', title: 'Interactive Demo', shortTitle: 'Demo' },
];

export const articles = [
  {
    id: 'webmastery',
    title: 'Web Mastery',
    subtitle: 'Browser & web platform internals',
    description:
      'A long-form journey through network delivery, browser engines, rendering, APIs, security, and architecture — with interactive diagrams throughout.',
    path: '#/webmastery',
    tag: 'Systems',
    sections: webMasterySections,
  },
  {
    id: 'lamport-clocks',
    title: 'Lamport Clocks',
    subtitle: 'Distributed event ordering',
    description:
      'Leslie Lamport’s 1978 paper explained simply — with analogies, the two rules, and a hands-on space-time diagram you can play with.',
    path: '#/lamport-clocks',
    tag: 'Distributed Systems',
    sections: lamportSections,
  },
];

export function getArticleById(articleId) {
  return articles.find((article) => article.id === articleId) ?? null;
}
