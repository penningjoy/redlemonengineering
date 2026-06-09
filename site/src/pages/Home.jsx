import { useEffect } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { articles } from '../articles/registry';
import { navigateToArticle } from '../lib/routing';
import { RedLemonMark } from '../components/RedLemonLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { useThemePreference } from '../theme';

export default function Home() {
  const { resolvedTheme, setTheme } = useThemePreference();

  useEffect(() => {
    document.title = 'Red Lemon Engineering';
  }, []);

  return (
    <div className="webmastery-theme rl-home min-h-screen wm-text font-sans antialiased">
      <div className="rl-home-glow" aria-hidden="true" />

      <header className="rl-home-header mx-auto flex max-w-4xl items-center justify-between px-4 py-6 sm:px-6">
        <div className="flex items-center gap-3">
          <RedLemonMark className="h-10 w-10" />
          <div>
            <div className="wm-heading text-lg font-semibold tracking-tight">Red Lemon Engineering</div>
            <div className="wm-subtle text-xs">Deep technical guides, quietly composed</div>
          </div>
        </div>
        <ThemeToggle activeTheme={resolvedTheme} onChange={setTheme} compact />
      </header>

      <main className="rl-home-main mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <section className="rl-home-hero mb-16 text-center">
          <p className="rl-home-eyebrow wm-subtle mb-4 text-xs font-medium uppercase tracking-[0.28em]">
            A calm place to learn hard things
          </p>
          <h1 className="wm-heading mx-auto mb-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Interactive articles on systems, browsers, and distributed computing
          </h1>
          <p className="wm-muted mx-auto max-w-xl text-sm leading-relaxed sm:text-base">
            Long-form guides with diagrams you can touch. Pick an article, follow the table of contents, and share any
            section with a link.
          </p>
        </section>

        <section aria-label="Article library">
          <div className="rl-home-section-label wm-subtle mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em]">
            <BookOpen className="h-3.5 w-3.5" />
            Library
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {articles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => navigateToArticle(article.id)}
                className="rl-article-card group text-left"
              >
                <div className="rl-article-card-tag">{article.tag}</div>
                <h2 className="wm-heading mb-2 text-xl font-semibold tracking-tight">{article.title}</h2>
                <p className="wm-muted mb-4 text-sm leading-relaxed">{article.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="wm-subtle text-xs">
                    {article.sections.length} sections · {article.subtitle}
                  </span>
                  <span className="rl-article-card-cta flex items-center gap-1 text-xs font-medium">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <p className="wm-subtle mt-16 text-center text-xs">
          Each article includes a persistent table of contents for easy navigation.
        </p>
      </main>
    </div>
  );
}
