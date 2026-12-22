import { useEffect } from 'react';

import styled from '@emotion/styled';

import { Layout } from 'Base/LinksGraph/Layout';

type DialogPropsType = {
  open: boolean;
  onClose: () => void;
  title?: string;
  content: string;
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: var(--color-overlay);
`;

const Surface = styled.div`
  position: relative;
  width: min(700px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);

  .content {
    margin: 0;
    padding: 40px 20px;
    max-width: none;

    @media (min-width: 768px) {
      padding: 40px;
    }

    ul {
      padding-left: 4px;
    }

    li {
      display: block;
    }
  }
`;

const CloseButton = styled.button`
  position: sticky;
  top: var(--space-3);
  float: right;
  margin: var(--space-3) var(--space-3) 0 0;
  z-index: 2;
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: var(--color-surface-hover);
  }
`;

export const Dialog = ({ onClose, open, title, content }: DialogPropsType) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Backdrop onClick={onClose}>
      <Surface
        role="dialog"
        aria-modal="true"
        aria-label={title ?? 'Details'}
        onClick={(event) => event.stopPropagation()}
      >
        <CloseButton type="button" onClick={onClose} aria-label="Close dialog">
          ×
        </CloseButton>
        <Layout title={title}>
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </Layout>
      </Surface>
    </Backdrop>
  );
};
