import fs from 'fs';
import type { GetStaticProps, NextPage } from 'next';
import path from 'path';
import readingTime from 'reading-time';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, linksOutCount, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';

type PageProps = {
  content: Content;
  minutes: number;
  words: number;
};

const Page: NextPage<PageProps> = ({ content, minutes, words }) => (
  <>
    <Head
      title="Sidenotes Experiment — TK"
      description="Tufte and sirupsen-style right-margin sidenotes powered by standard Markdown footnotes with collision avoidance and mobile inline disclosure."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <Layout
        title="Sidenotes"
        date="2026-12-22"
        tags={[]}
        minutes={minutes}
        words={words}
        linksOut={linksOutCount(content)}
        backLink={{ href: '/experiments', label: 'Experiments' }}
      >
        <MDX content={content} />
      </Layout>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const filePath = path.join(
    process.cwd(),
    'content/experiments/sidenotes.mdx',
  );
  const source = fs.readFileSync(filePath, 'utf8');
  const content = await serializeMDX(source);
  const stats = readingTime(source);

  return {
    props: {
      content,
      minutes: Math.max(1, Math.round(stats.minutes)),
      words: stats.words,
    },
  };
};

export default Page;
