import { FC, useEffect, useRef, useState } from 'react';

import styled from '@emotion/styled';

const Button = styled.button<{ copied: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid
    ${({ copied }) => (copied ? 'var(--color-accent)' : 'var(--color-border)')};
  background: ${({ copied }) =>
    copied ? 'var(--color-accent-soft)' : 'transparent'};
  color: ${({ copied }) =>
    copied ? 'var(--color-accent)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: var(--text-xs);
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: ${({ copied }) =>
        copied ? 'var(--color-accent)' : 'var(--color-heading)'};
      border-color: ${({ copied }) =>
        copied ? 'var(--color-accent)' : 'var(--color-border-strong)'};
    }
  }

  &:active {
    transform: scale(0.97);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export type CopyLinkButtonProps = {
  /** Path or path+hash relative to origin (e.g. "/syllabi#transformers-foundation-models"). */
  path: string;
  label?: string;
  ariaLabel?: string;
};

export const CopyLinkButton: FC<CopyLinkButtonProps> = ({
  path,
  label = 'copy link',
  ariaLabel,
}) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else if (typeof document !== 'undefined') {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      // Clipboard denied in restricted environments; stay quiet.
    }
  };

  return (
    <Button
      type="button"
      copied={copied}
      onClick={handleCopy}
      aria-label={ariaLabel ?? `${label} (${path})`}
      aria-live="polite"
    >
      {copied ? 'copied' : label}
    </Button>
  );
};
