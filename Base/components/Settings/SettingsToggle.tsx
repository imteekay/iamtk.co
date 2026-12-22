import styled from '@emotion/styled';
import { faSlidersH } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useSettings } from './SettingsContext';

const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
      border-color: var(--color-border-strong);
    }
  }

  &:active {
    transform: scale(0.96);
  }
`;

export const SettingsToggle = () => {
  const { toggleSidebar } = useSettings();

  return (
    <Button
      type="button"
      onClick={toggleSidebar}
      aria-label="Open display settings"
    >
      <FontAwesomeIcon icon={faSlidersH} size="sm" />
    </Button>
  );
};
