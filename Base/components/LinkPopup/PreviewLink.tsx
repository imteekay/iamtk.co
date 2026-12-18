import { AnchorHTMLAttributes } from 'react';

import { marksFor } from './marks';
import type { LinkPreviews } from 'src/lib/linkPreviews';

type Props = AnchorHTMLAttributes<HTMLAnchorElement>;

// Links that get a popup: this site's pages and http(s) addresses. Same-page
// anchors are marked in the browser (markLinks), where their targets can be seen.
export const hasPreview = (href?: string) =>
  !!href &&
  (/^https?:\/\//.test(href) ||
    (href.startsWith('/') && !href.startsWith('//')));

const metaOf = (author?: string, published?: string) =>
  [author, published].filter(Boolean).join(' · ') || undefined;

// The MDX `a`: marks the link for the popup, draws its logo or mark, and carries
// what the build learned about it (`yarn update:link-previews`), so the card needs
// no request.
export const createPreviewLink = (previews: LinkPreviews) => {
  const PreviewLink = ({ href, children, ...rest }: Props) => {
    if (!hasPreview(href)) {
      return (
        <a href={href} {...rest}>
          {children}
        </a>
      );
    }
    const p = previews[href!];
    const { icon, mark } = marksFor(href!);
    return (
      // ARIA 1.2 allows aria-haspopup on links; the lint rule predates it.
      // eslint-disable-next-line jsx-a11y/role-supports-aria-props
      <a
        href={href}
        {...rest}
        aria-haspopup="dialog"
        data-preview=""
        data-icon={icon}
        data-mark={mark}
        data-preview-frame={p?.frame}
        data-preview-title={p?.title}
        data-preview-desc={p?.description}
        data-preview-site={p?.site}
        data-preview-meta={metaOf(p?.author, p?.published)}
        data-preview-cited={p?.citedIn}
        data-preview-status={p?.status}
        data-preview-excerpt={p?.hasExcerpt ? '' : undefined}
      >
        {children}
      </a>
    );
  };
  return PreviewLink;
};
