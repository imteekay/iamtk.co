import React, { useMemo } from 'react';

import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { InlineMath, BlockMath } from 'react-katex';
import TweetEmbed from 'react-tweet-embed';

import { createPreviewLink } from 'Base/components/LinkPopup';
import { PostAndDate } from 'Base/components/PostAndDate';
import { SideBySideImages } from 'Base/components/SideBySideImages';
import { SideBySideVideos } from 'Base/components/SideBySideVideos';
import { fadeComponents, SmoothRender } from 'Base/components/SmoothRender';
import { Venn } from 'Base/components/Venn';
import type { LinkOut, LinkPreviews } from 'src/lib/linkPreviews';

/** Coerce MDX children to a string so KaTeX receives a string (it throws on non-string). */
function mathChildrenToString(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (children == null) return '';
  if (Array.isArray(children))
    return children.map(mathChildrenToString).join('');
  if (React.isValidElement(children) && children.props?.children != null) {
    return mathChildrenToString(children.props.children);
  }
  return String(children);
}

/** Wrapper so InlineMath always gets a string (MDX can pass React nodes as children). */
const SafeInlineMath = (props: {
  math?: string;
  children?: React.ReactNode;
}) => <InlineMath math={props.math ?? mathChildrenToString(props.children)} />;

/** Wrapper so BlockMath always gets a string (MDX can pass React nodes as children). */
const SafeBlockMath = (props: {
  math?: string;
  children?: React.ReactNode;
}) => <BlockMath math={props.math ?? mathChildrenToString(props.children)} />;

export type Content = MDXRemoteSerializeResult<
  Record<string, unknown>,
  Record<string, unknown>
>;

interface MDXPropTypes {
  content: Content;
  /** End with the post's "Links out" (noghartt.dev). */
  showLinksOut?: boolean;
}

/** How many outside links the content uses, for the post's meta line. */
export const linksOutCount = (content: Content) =>
  ((content.scope?.linksOut as LinkOut[] | undefined) ?? []).length;

const components = {
  ...fadeComponents,
  PostAndDate,
  SideBySideImages,
  TweetEmbed,
  SmoothRender,
  SideBySideVideos,
  InlineMath: SafeInlineMath,
  BlockMath: SafeBlockMath,
  Venn,
};

// Every outside link the post uses, once, with its logo or mark, its title from
// the build when there is one, and how often the post uses it. Each opens its popup.
const LinksOut = ({
  links,
  previews,
}: {
  links: LinkOut[];
  previews: LinkPreviews;
}) => {
  const A = createPreviewLink(previews);
  return (
    <section className="links-out" aria-label="Links out">
      <h2>
        Links out <span className="lp-mono">· {links.length}</span>
      </h2>
      <ul>
        {links.map(({ href, count }) => (
          <li key={href}>
            <A href={href}>
              {previews[href]?.title ||
                href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
            </A>
            {count > 1 && <span className="lp-mono">· {count} times</span>}
          </li>
        ))}
      </ul>
    </section>
  );
};

export const MDX = ({ content, showLinksOut = false }: MDXPropTypes) => {
  const previews = content.scope?.linkPreviews as LinkPreviews | undefined;
  const withLinks = useMemo(
    () => ({ ...components, a: createPreviewLink(previews ?? {}) }),
    [previews],
  );
  const linksOut = (content.scope?.linksOut as LinkOut[] | undefined) ?? [];
  return (
    <>
      <MDXRemote {...content} components={withLinks} />
      {showLinksOut && linksOut.length > 0 && (
        <LinksOut links={linksOut} previews={previews ?? {}} />
      )}
    </>
  );
};
