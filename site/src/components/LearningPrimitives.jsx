import { CheckCircle, Info, Lightbulb, ShieldAlert } from 'lucide-react';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const toneIcons = {
  note: Info,
  insight: Lightbulb,
  success: CheckCircle,
  warning: ShieldAlert,
};

export function ArticleHero({ eyebrow, title, dek, icon: Icon, children }) {
  return (
    <header className="rl-lesson-hero">
      {eyebrow ? (
        <div className="rl-lesson-eyebrow">
          {Icon ? <Icon className="h-4 w-4" /> : null}
          {eyebrow}
        </div>
      ) : null}
      <h1 className="rl-lesson-title">{title}</h1>
      {dek ? <p className="rl-lesson-dek">{dek}</p> : null}
      {children ? <div className="rl-lesson-hero-actions">{children}</div> : null}
    </header>
  );
}

export function LessonButton({ variant = 'secondary', size = 'md', className = '', children, ...props }) {
  return (
    <button type="button" className={cx('rl-button', `rl-button-${variant}`, `rl-button-${size}`, className)} {...props}>
      {children}
    </button>
  );
}

export function DemoPanel({ eyebrow, title, icon: Icon, actions, children, className = '' }) {
  return (
    <section className={cx('rl-demo-panel', className)}>
      <div className="rl-demo-panel-header">
        <div className="min-w-0">
          {eyebrow ? <div className="rl-panel-eyebrow">{eyebrow}</div> : null}
          <h3 className="rl-demo-panel-title">
            {Icon ? <Icon className="h-4 w-4" /> : null}
            {title}
          </h3>
        </div>
        {actions ? <div className="rl-demo-panel-actions">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function LearningCallout({ tone = 'note', title, icon: IconProp, children, className = '' }) {
  const Icon = IconProp ?? toneIcons[tone] ?? Info;

  return (
    <aside className={cx('rl-callout', `rl-callout-${tone}`, className)}>
      <div className="rl-callout-icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        {title ? <div className="rl-callout-title">{title}</div> : null}
        <div className="rl-callout-body">{children}</div>
      </div>
    </aside>
  );
}

export function SegmentControl({ options, value, onChange, ariaLabel, className = '' }) {
  return (
    <div className={cx('rl-segment-control', className)} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            className="rl-segment-option"
            data-active={isActive}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
          >
            {option.icon ? <option.icon className="h-3.5 w-3.5" /> : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function MetaChip({ icon: Icon, children }) {
  return (
    <span className="rl-meta-chip">
      {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
      {children}
    </span>
  );
}
