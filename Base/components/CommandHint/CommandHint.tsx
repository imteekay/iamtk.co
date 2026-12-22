import { useEffect, useState } from 'react';

import styled from '@emotion/styled';
import { useKBar } from 'kbar';

/* "press ⌘ K to navigate" — keycaps teach the shortcut; clicking opens it too. */
const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  height: 32px;
  padding: 0 var(--space-2);
  margin-left: calc(-1 * var(--space-2));
  border: 0;
  border-radius: var(--radius);
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
    }
  }

  &:active {
    transform: scale(0.98);
  }

  kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 22px;
    height: 22px;
    padding: 0 5px;
    font-family: inherit;
    font-size: 11px;
    line-height: 1;
    border: 1px solid var(--color-border);
    border-bottom-width: 2px;
    border-radius: 5px;
    background: var(--color-surface);
    color: inherit;
  }
`;

const Keys = styled.span`
  display: inline-flex;
  gap: 3px;
`;

export const CommandHint = () => {
  const { query } = useKBar();
  const [modKey, setModKey] = useState('⌘');

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setModKey('Ctrl');
  }, []);

  return (
    <Button
      type="button"
      onClick={() => query.toggle()}
      aria-label={`Open command menu (${modKey}K)`}
    >
      press
      <Keys>
        <kbd>{modKey}</kbd>
        <kbd>K</kbd>
      </Keys>
      to navigate
    </Button>
  );
};
