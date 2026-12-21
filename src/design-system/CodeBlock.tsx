import {
  type ComponentPropsWithoutRef,
  useEffect,
  useRef,
  useState,
} from 'react';

import styled from '@emotion/styled';
import { motion, useReducedMotion } from 'framer-motion';

import { useSettings } from 'Base/components/Settings';
import { fadeInViewProps } from 'src/design-system/motion';

const Wrapper = styled.div`
  position: relative;
  margin: var(--space-5) 0;

  pre {
    margin: 0;
  }

  &:hover button,
  &:focus-within button {
    opacity: 1;
  }
`;

const CopyButton = styled.button<{ copied: boolean }>`
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  z-index: 2;
  min-height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid
    ${({ copied }) =>
      copied ? 'var(--color-accent)' : 'var(--color-border-strong)'};
  border-radius: var(--radius-sm, 4px);
  background: var(--color-surface);
  color: ${({ copied }) =>
    copied ? 'var(--color-accent)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  opacity: ${({ copied }) => (copied ? 1 : 0)};
  transition: opacity var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  &:hover {
    color: var(--color-text);
    background: var(--color-surface-hover);
  }

  @media (pointer: coarse) {
    opacity: 1;
  }
`;

export const CodeBlock = ({
  children,
  ...props
}: ComponentPropsWithoutRef<'pre'>) => {
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const { settings } = useSettings();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    if (!text || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable or blocked; fail silently.
    }
  };

  const content = (
    <Wrapper>
      <CopyButton
        type="button"
        copied={copied}
        onClick={handleCopy}
        aria-label={copied ? 'Copied code' : 'Copy code'}
      >
        {copied ? 'copied' : 'copy'}
      </CopyButton>
      <pre ref={preRef} {...props}>
        {children}
      </pre>
    </Wrapper>
  );

  if (!settings.fadeIn || prefersReducedMotion) {
    return content;
  }

  return <motion.div {...fadeInViewProps}>{content}</motion.div>;
};
