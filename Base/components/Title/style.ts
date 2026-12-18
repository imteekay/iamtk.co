import { css } from '@emotion/css';

const base = css`
  letter-spacing: 0.01em;
  font-style: normal;
  font-weight: 700;
  color: var(--color-heading);
  display: block;
  text-transform: none;
  text-wrap: balance;
`;

/** Page / section title (index pages and home sections). */
export const titleStyle = css`
  ${base};
  font-size: 2.2em;
  margin-top: 3rem;
  margin-bottom: 0.1rem;

  @media (max-width: 575px) {
    font-size: 1.8em;
    margin-top: 2rem;
  }
`;

/** Article title (top of a post). */
export const articleTitleStyle = css`
  ${base};
  font-size: 2em;
  margin-top: 0;
  margin-bottom: 0;
  line-height: 1.25;

  @media (max-width: 575px) {
    font-size: 1.6em;
  }
`;
