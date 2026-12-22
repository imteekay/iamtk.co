import { FC } from 'react';

import { css } from '@emotion/css';

import { ShareButtons } from 'Base/Article/SocialLinks';
import { Tags } from 'Base/Article/Tags';
import { SubstackEmbed } from 'Base/Community/SubstackEmbed';
import { mediaQuery } from 'Base/mediaQuery';
import { Tag } from 'src/lib/getPostMetadata';

type FooterPropTypes = {
  tags: Tag[];
};

const footerBarStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-direction: column;
  gap: 20px;
  margin-top: var(--space-5);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);

  ${mediaQuery['sm']} {
    flex-direction: row;
    align-items: center;
  }
`;

const actionsGroupStyle = css`
  display: flex;
  align-items: center;
  gap: var(--space-4);
`;

const backToTopStyle = css`
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-family: inherit;
  font-size: var(--text-xs);
  padding: 6px 12px;
  cursor: pointer;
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

export const Footer: FC<FooterPropTypes> = ({ tags }) => (
  <>
    <SubstackEmbed />
    <div className={footerBarStyle}>
      <Tags tags={tags} />
      <div className={actionsGroupStyle}>
        <ShareButtons />
        <button
          type="button"
          className={backToTopStyle}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
        >
          ↑ top
        </button>
      </div>
    </div>
  </>
);
