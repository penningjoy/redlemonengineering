import { Moon, Sun } from 'lucide-react';
import { themes } from '../theme';

export function ThemeToggle({ activeTheme, onChange, compact = false }) {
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
