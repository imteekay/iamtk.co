import { FC, CSSProperties } from 'react';

import { useMatches, KBarResults } from 'kbar';

import { ResultItem } from './ResultItem';

const groupNameStyle: CSSProperties = {
  padding: '10px 16px 6px',
  fontSize: '10px',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  background: 'var(--color-bg)',
  color: 'var(--color-text-muted)',
};

export const RenderResults: FC = () => {
  const { results } = useMatches();

  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) =>
        typeof item === 'string' ? (
          <div style={groupNameStyle}>{item}</div>
        ) : (
          <ResultItem action={item} active={active} />
        )
      }
    />
  );
};
