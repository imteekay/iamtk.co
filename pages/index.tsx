import type { GetStaticProps, NextPage } from 'next';

import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { titleStyle } from 'Base/components/Title/style';
import { About } from 'Home/components/About';
import { Latest } from 'Home/components/Latest';
import { SkipLink } from 'Home/components/SkipLink';
import { EntryList, EntryRow } from 'src/design-system';
import { getLatest, LatestItem } from 'src/lib/getLatest';

const EXPLORE_LINKS = [
  {
    href: '/series',
    title: 'series',
    description:
      'Long-form learning tracks across compilers, ML, TypeScript, and frontend craft.',
  },
  {
    href: '/projects',
    title: 'projects',
    description: 'Tools, roadmaps, and personal systems built in public.',
  },
  {
    href: '/habit-tracker',
    title: 'habit tracker',
    description: 'Daily consistency logs across health, fitness, and learning.',
  },
  {
    href: '/commonplace',
    title: 'commonplace book',
    description:
      'Notes, quotes, and connected ideas gathered from books and talks.',
  },
  {
    href: '/bookshelf',
    title: 'bookshelf',
    description: 'Interactive shelf of books read and key takeaways.',
  },
  {
    href: '/experiments',
    title: 'experiments',
    description: 'Small UI prototypes, graphs, and interactive studies.',
  },
];

type PageProps = { latest: LatestItem[] };

const Page: NextPage<PageProps> = ({ latest }) => (
  <>
    <Head
      title="TK's website about software engineering, web development, and career in tech"
      description="Learning & Improving with TK: a website about software engineering, web development, and career in tech"
      imageUrl="/logo.jpeg"
    />
    <SkipLink />
    <main id="main">
      <div className="content">
        <Title text="TK Kinoshita" />
        <About />
        <Latest items={latest} />
        <section id="explore">
          <h2 className={titleStyle}>explore</h2>
          <EntryList>
            {EXPLORE_LINKS.map((item) => (
              <EntryRow
                key={item.href}
                href={item.href}
                title={item.title}
                description={item.description}
                inlineDescription
              />
            ))}
          </EntryList>
        </section>
      </div>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => ({
  props: { latest: getLatest() },
});

export default Page;
