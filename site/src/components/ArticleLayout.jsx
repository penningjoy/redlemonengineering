import { useEffect, useRef, useState } from 'react';
import { BookOpen, List, X } from 'lucide-react';
import { articles, getArticleById } from '../articles/registry';
import { navigateHome, navigateToArticle, navigateToSection } from '../lib/routing';
import { RedLemonMark } from './RedLemonLogo';
import { ThemeToggle } from './ThemeToggle';
import { useThemePreference } from '../theme';

function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? null);

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    for (const sectionId of sectionIds) {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}

function SidebarNav({ article, activeSection, resolvedTheme, setTheme, onNavigate }) {
  const otherArticles = articles.filter((entry) => entry.id !== article.id);

  return (
    <nav className="rl-sidebar-nav flex h-full flex-col" aria-label="Site navigation">
      <button
        type="button"
        onClick={() => {
          navigateHome();
          onNavigate?.();
        }}
        className="rl-home-link group mb-8 flex items-center gap-3 text-left"
      >
        <RedLemonMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
        <div className="min-w-0">
          <div className="wm-heading text-sm font-semibold tracking-tight">Red Lemon Notes</div>
          <div className="wm-subtle text-[11px] tracking-wide">By Joydeep Banerjee</div>
        </div>
      </button>

      <div className="rl-nav-group">
        <div className="rl-nav-label">Library</div>
        <ul className="space-y-0.5">
          {articles.map((entry) => {
            const isCurrent = entry.id === article.id;

            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => {
                    navigateToArticle(entry.id);
                    onNavigate?.();
                  }}
                  className="rl-nav-item w-full text-left"
                  data-active={isCurrent}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  <span className="rl-nav-item-title">{entry.title}</span>
                  <span className="rl-nav-item-meta">{entry.tag}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rl-nav-group mt-8 flex-1 overflow-hidden">
        <div className="rl-nav-label flex items-center gap-1.5">
          <BookOpen className="h-3 w-3" />
          In this article
        </div>
        <ul className="rl-toc-list hover-scrollbar max-h-[min(50vh,28rem)] space-y-0.5 overflow-y-auto pr-1">
          {article.sections.map((section, index) => {
            const isActive = activeSection === section.id;

            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => {
                    navigateToSection(article.id, section.id);
                    onNavigate?.();
                  }}
                  className="rl-toc-item w-full text-left"
                  data-active={isActive}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="rl-toc-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="rl-toc-title">{section.shortTitle ?? section.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {otherArticles.length > 0 ? (
        <div className="rl-nav-group mt-6 border-t border-[color:var(--wm-panel-border)] pt-5">
          <div className="rl-nav-label">Continue reading</div>
          {otherArticles.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => {
                navigateToArticle(entry.id);
                onNavigate?.();
              }}
              className="rl-continue-link w-full text-left"
            >
              {entry.title}
              <span className="block text-[11px] opacity-70">{entry.subtitle}</span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="rl-sidebar-footer mt-6 border-t border-[color:var(--wm-panel-border)] pt-5">
        <ThemeToggle activeTheme={resolvedTheme} onChange={setTheme} compact />
      </div>
    </nav>
  );
}

export function ArticleLayout({ articleId, children }) {
  const article = getArticleById(articleId);
  const { resolvedTheme, setTheme } = useThemePreference();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const openNavButtonRef = useRef(null);
  const closeNavButtonRef = useRef(null);
  const sectionIds = article?.sections.map((section) => section.id) ?? [];
  const activeSection = useActiveSection(sectionIds);

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    window.requestAnimationFrame(() => openNavButtonRef.current?.focus());
  };

  useEffect(() => {
    if (!article) {
      return;
    }

        document.title = `${article.title} | Red Lemon Notes`;
  }, [article]);

  useEffect(() => {
    if (!mobileNavOpen) {
      return undefined;
    }

    closeNavButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileNavOpen(false);
        window.requestAnimationFrame(() => openNavButtonRef.current?.focus());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  if (!article) {
    return null;
  }

  return (
    <div className="webmastery-theme rl-article-shell min-h-screen wm-text font-sans antialiased">
      <a className="rl-skip-link" href="#article-main">
        Skip to article
      </a>

      <aside className="rl-sidebar hidden lg:flex" aria-label="Article navigation sidebar">
        <SidebarNav
          article={article}
          activeSection={activeSection}
          resolvedTheme={resolvedTheme}
          setTheme={setTheme}
        />
      </aside>

      {mobileNavOpen ? (
        <div className="rl-mobile-nav-overlay lg:hidden" role="presentation" onClick={closeMobileNav} />
      ) : null}

      <aside
        className={`rl-sidebar rl-sidebar-mobile lg:hidden ${mobileNavOpen ? 'is-open' : ''}`}
        aria-label="Article navigation sidebar"
        aria-hidden={!mobileNavOpen}
        aria-modal={mobileNavOpen ? 'true' : undefined}
        role={mobileNavOpen ? 'dialog' : undefined}
        inert={mobileNavOpen ? undefined : ''}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="wm-subtle text-xs font-medium uppercase tracking-[0.2em]">Navigate</span>
          <button
            type="button"
            ref={closeNavButtonRef}
            onClick={closeMobileNav}
            className="rl-icon-button"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <SidebarNav
          article={article}
          activeSection={activeSection}
          resolvedTheme={resolvedTheme}
          setTheme={setTheme}
          onNavigate={closeMobileNav}
        />
      </aside>

      <div className="rl-article-main">
        <header className="rl-article-header sticky top-0 z-40 border-b backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <div className="wm-subtle text-[10px] font-medium uppercase tracking-[0.22em]">{article.tag}</div>
              <h1 className="wm-heading truncate text-base font-semibold sm:text-lg">{article.title}</h1>
            </div>
            <button
              type="button"
              ref={openNavButtonRef}
              onClick={() => setMobileNavOpen(true)}
              className="rl-icon-button lg:hidden"
              aria-label="Open table of contents"
              aria-expanded={mobileNavOpen}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main id="article-main" className="rl-article-content mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
