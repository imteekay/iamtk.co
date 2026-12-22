import { CSSProperties, forwardRef } from 'react';

import { ActionImpl } from 'kbar';

type ResultItemProps = {
  action: ActionImpl;
  active: boolean;
};

const kbdStyle: CSSProperties = {
  padding: '2px 6px',
  textTransform: 'uppercase',
  color: 'var(--color-text-muted)',
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm)',
  fontFamily: 'inherit',
  fontSize: '11px',
  lineHeight: 1.3,
};

const shortcutStyle: CSSProperties = {
  display: 'grid',
  gridAutoFlow: 'column',
  gap: '4px',
};

const actionStyle: CSSProperties = {
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
};

const actionRowStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const getResultStyle = (active: boolean): CSSProperties => ({
  padding: '10px 16px',
  background: active ? 'var(--color-surface-hover)' : 'var(--color-bg)',
  boxShadow: active ? 'inset 2px 0 0 var(--color-accent)' : 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: 0,
  cursor: 'pointer',
  fontSize: '14px',
  color: active ? 'var(--color-heading)' : 'var(--color-text)',
});

export const ResultItem = forwardRef<HTMLInputElement, ResultItemProps>(
  ({ action, active }, ref) => {
    return (
      <div ref={ref} style={getResultStyle(active)}>
        <div style={actionStyle}>
          {action.icon && action.icon}
          <div style={actionRowStyle}>
            <span>{action.name}</span>
          </div>
        </div>
        {action.shortcut?.length ? (
          <div aria-hidden style={shortcutStyle}>
            {action.shortcut.map((shortcut) => (
              <kbd key={shortcut} style={kbdStyle}>
                {shortcut}
              </kbd>
            ))}
          </div>
        ) : null}
      </div>
    );
  },
);

ResultItem.displayName = 'ResultItem';
