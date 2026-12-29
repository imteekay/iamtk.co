import Link from 'next/link';

import fs from 'fs';
import type { GetStaticProps, NextPage } from 'next';
import path from 'path';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Content, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import { Title } from 'Base/components/Title';
import { stripRelativeLinks } from 'src/lib/lifeDesign';

type Props = { content: Content };

export const getStaticProps: GetStaticProps<Props> = async () => {
  const file = path.join(process.cwd(), 'docs', 'life-design-2027.md');
  const raw = fs.readFileSync(file, 'utf8');
  // Drop the H1: the page renders its own title.
  const body = stripRelativeLinks(raw.replace(/^# .*\n/, ''));
  return { props: { content: await serializeMDX(body) } };
};

const Page: NextPage<Props> = ({ content }) => (
  <>
    <Head
      title="TK —— Life Design 2027"
      description="Q1 2027 goals, weekly habits, review system and how I track progress in public."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="Life Design 2027" />
        <p>
          <Link href="/life-design/goals">Goal charts</Link> ·{' '}
          <Link href="/life-design/progress">Progress</Link> ·{' '}
          <Link href="/habit-tracker">Habit tracker</Link> ·{' '}
          <Link href="/updates">Updates</Link>
        </p>
        <MDX content={content} />
      </div>
    </main>
  </>
);

export default Page;
