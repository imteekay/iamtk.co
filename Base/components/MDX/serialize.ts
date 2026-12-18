import { serialize } from 'next-mdx-remote/serialize';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

import { linksOutOf, pickLinkPreviews } from 'src/lib/linkPreviews';

// Server only. The previews of the outside links this content uses travel in the
// result's scope, so every page rendering it gets them without asking.
export const serializeMDX = async (content: string) => {
  const result = await serialize(content, {
    blockJS: false,
    mdxOptions: {
      rehypePlugins: [rehypeHighlight],
      remarkPlugins: [remarkGfm],
    },
  });
  return {
    ...result,
    scope: {
      linkPreviews: pickLinkPreviews(content),
      linksOut: linksOutOf(content),
    },
  };
};
