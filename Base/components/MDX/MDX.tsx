import React, { useMemo } from 'react';

import 'katex/dist/katex.min.css';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { InlineMath, BlockMath } from 'react-katex';
import TweetEmbed from 'react-tweet-embed';

import { createPreviewLink } from 'Base/components/LinkPopup';
import { PaperFigure } from 'Base/components/PaperFigure';
import { PostAndDate } from 'Base/components/PostAndDate';
import { SideBySideImages } from 'Base/components/SideBySideImages';
import { SideBySideVideos } from 'Base/components/SideBySideVideos';
import { fadeComponents, SmoothRender } from 'Base/components/SmoothRender';
import {
  PhotoGallery,
  PhotoLightboxProvider,
  StoryImage,
  StoryNote,
  StoryVideo,
} from 'Base/components/StoryMedia';
import { Venn } from 'Base/components/Venn';
import { CodeBlock } from 'src/design-system';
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
}

/** How many outside links the content uses, for the post's meta line. */
export const linksOutCount = (content: Content) =>
  ((content.scope?.linksOut as LinkOut[] | undefined) ?? []).length;

const components = {
  ...fadeComponents,
  pre: CodeBlock,
  PaperFigure,
  PostAndDate,
  SideBySideImages,
  TweetEmbed,
  SmoothRender,
  SideBySideVideos,
  InlineMath: SafeInlineMath,
  BlockMath: SafeBlockMath,
  Venn,
  StoryImage,
  PhotoGallery,
  StoryVideo,
  StoryNote,
};

export const MDX = ({ content }: MDXPropTypes) => {
  const previews = content.scope?.linkPreviews as LinkPreviews | undefined;
  const withLinks = useMemo(
    () => ({ ...components, a: createPreviewLink(previews ?? {}) }),
    [previews],
  );
  return (
    <PhotoLightboxProvider>
      <MDXRemote {...content} components={withLinks} />
    </PhotoLightboxProvider>
  );
};
