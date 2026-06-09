import { getArticleById } from '../articles/registry';

export function parseRoute(hashValue = typeof window !== 'undefined' ? window.location.hash : '') {
  const normalizedHash = hashValue.replace(/^#\/?/, '').trim().replace(/\/+$/, '');

  if (!normalizedHash) {
    return { view: 'home', articleId: null, sectionId: null };
  }

  const [articleSlug, sectionId] = normalizedHash.split('/');

  if (articleSlug === 'lamport-clocks') {
    return { view: 'article', articleId: 'lamport-clocks', sectionId: sectionId || null };
  }

  if (articleSlug === 'webmastery') {
    return { view: 'article', articleId: 'webmastery', sectionId: sectionId || null };
  }

  return { view: 'home', articleId: null, sectionId: null };
}

export function buildArticleHash(articleId, sectionId) {
  if (!articleId) {
    return '#/';
  }

  const article = getArticleById(articleId);
  const base = article?.path ?? `#/${articleId}`;

  if (!sectionId) {
    return base;
  }

  return `${base}/${sectionId}`;
}

export function navigateToSection(articleId, sectionId) {
  if (typeof window === 'undefined') {
    return;
  }

  const nextHash = buildArticleHash(articleId, sectionId);

  if (window.location.hash === nextHash) {
    scrollToSection(sectionId);
    return;
  }

  window.location.hash = nextHash;
}

export function navigateToArticle(articleId) {
  if (typeof window === 'undefined') {
    return;
  }

  window.location.hash = buildArticleHash(articleId);
}

export function navigateHome() {
  if (typeof window === 'undefined') {
    return;
  }

  window.location.hash = '#/';
}

export function scrollToSection(sectionId, behavior = 'smooth') {
  if (typeof window === 'undefined') {
    return;
  }

  if (!sectionId) {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior, block: 'start' });
  }
}

export function isValidSection(articleId, sectionId) {
  if (!sectionId) {
    return false;
  }

  const article = getArticleById(articleId);
  return article?.sections?.some((section) => section.id === sectionId) ?? false;
}
