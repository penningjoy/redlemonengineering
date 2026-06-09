import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Clock3, Gauge, MousePointerClick, Sparkles } from 'lucide-react';
import { articles } from '../articles/registry';
import { navigateToArticle } from '../lib/routing';
import { RedLemonMark } from '../components/RedLemonLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { useThemePreference } from '../theme';
import { LessonButton, MetaChip } from '../components/LearningPrimitives';

const previewSteps = [
  {
    title: 'A local moment',
    copy: 'One process records what it knows.',
  },
  {
    title: 'A message crosses over',
    copy: 'The note carries a little history with it.',
  },
  {
    title: 'The story stays ordered',
    copy: 'The receiver catches up before writing the next line.',
  },
];

function LearningPreview() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="rl-home-preview" aria-label="Featured interactive learning preview">
      <div className="rl-preview-track" aria-hidden="true">
        <div className="rl-preview-process top-[35%]">
          <span className="rl-preview-process-label">P1</span>
        </div>
        <div className="rl-preview-process top-[68%]">
          <span className="rl-preview-process-label">P2</span>
        </div>
        <div className="rl-preview-event left-[22%] top-[24%]" data-muted={activeStep < 0}>
          1
        </div>
        <div className="rl-preview-event left-[42%] top-[24%]" data-muted={activeStep < 1}>
          2
        </div>
        {activeStep >= 1 ? <div className="rl-preview-arrow" /> : null}
        <div className="rl-preview-event left-[68%] top-[57%]" data-muted={activeStep < 2}>
          3
        </div>
      </div>

      <div>
        <div className="rl-lesson-eyebrow mb-3">
          <Sparkles className="h-4 w-4" />
          From Lamport Clocks
        </div>
        <h2 className="wm-heading mb-2 text-xl font-semibold tracking-tight">Some ideas are easier when they move</h2>
        <p className="wm-muted mb-4 text-sm leading-relaxed">
          A quiet diagram from the Lamport clocks guide. Step through it at your own pace, then wander into the full
          article when you are ready.
        </p>
        <div className="rl-preview-step-list mb-4">
          {previewSteps.map((step, index) => (
            <button
              key={step.title}
              type="button"
              className="rl-preview-step"
              data-active={activeStep === index}
              onClick={() => setActiveStep(index)}
            >
              <span className="rl-preview-step-title">{step.title}</span>
              <span className="rl-preview-step-copy">{step.copy}</span>
            </button>
          ))}
        </div>
        <LessonButton variant="primary" onClick={() => navigateToArticle('lamport-clocks')}>
          Read the note
          <ArrowRight className="h-4 w-4" />
        </LessonButton>
      </div>
    </section>
  );
}

export default function Home() {
  const { resolvedTheme, setTheme } = useThemePreference();

  useEffect(() => {
    document.title = 'Red Lemon Notes';
  }, []);

  return (
    <div className="webmastery-theme rl-home min-h-screen wm-text font-sans antialiased">
      <div className="rl-home-glow" aria-hidden="true" />

      <header className="rl-home-header mx-auto flex max-w-4xl items-center justify-between px-4 py-6 sm:px-6">
        <div className="flex items-center gap-3">
          <RedLemonMark className="h-10 w-10" />
          <div>
            <div className="wm-heading text-lg font-semibold tracking-tight">Red Lemon Notes</div>
            <div className="wm-subtle text-xs">By Joydeep Banerjee</div>
          </div>
        </div>
        <ThemeToggle activeTheme={resolvedTheme} onChange={setTheme} compact />
      </header>

      <main className="rl-home-main mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <section className="rl-home-hero mb-16 text-center">
          <p className="rl-home-eyebrow wm-subtle mb-4 text-xs font-medium uppercase tracking-[0.28em]">
            Essays and notes
          </p>
          <h1 className="wm-heading mx-auto mb-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Notes on engineering and technology
          </h1>
          <blockquote className="wm-muted mx-auto max-w-xl text-sm leading-relaxed sm:text-base">
            <p>“Millions saw the apple fall, but Newton asked why.”</p>
            <footer className="mt-2 text-xs text-[color:var(--wm-subtle)]">Bernard Baruch</footer>
          </blockquote>
        </section>

        <LearningPreview />

        <section aria-label="Article library">
          <div className="rl-home-section-label wm-subtle mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em]">
            <BookOpen className="h-3.5 w-3.5" />
            Essays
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
                <div className="mb-4 flex flex-wrap gap-2">
                  <MetaChip icon={Clock3}>{article.readingTime}</MetaChip>
                  <MetaChip icon={Gauge}>{article.difficulty}</MetaChip>
                  <MetaChip icon={MousePointerClick}>{article.sections.length} sections</MetaChip>
                </div>
                <div className="rl-article-card-promise">
                  <p className="wm-heading mb-2 text-sm font-medium">{article.promise}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="wm-subtle text-xs">
                    {article.subtitle}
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
          Built for returning to the exact paragraph, diagram, or checklist you need.
        </p>
      </main>
    </div>
  );
}
