import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { List } from 'Base/components/List';

const notes = [
  {
    link: '/notes/building-a-good-life',
    title: 'Building a Good Life',
    description: 'Notes on the Building a Good Life by Michael Saylor',
    target: '',
    rel: '',
  },
  {
    link: '/notes/how-to-learn-complex-skills-quickly',
    title: 'How to Learn Complex Skills Quickly',
    description:
      'Notes on the How to Learn Complex Skills Quickly by Justin Sung',
    target: '',
    rel: '',
  },
  {
    link: '/notes/how-typescript-is-integrated-in-your-editor',
    title: 'How TypeScript is integrated in your editor',
    description: 'Notes on how TypeScript powers editor tooling',
    target: '',
    rel: '',
  },
  {
    link: '/notes/starting-a-dedicated-web-performance-team',
    title: 'Starting a Dedicated Web Performance Team',
    description: 'Notes on the Web Performance Team by Sarah Dapul-Weberman',
    target: '',
    rel: '',
  },
];

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Notes"
      description="Learning & Improving with TK —— Notes"
      imageUrl="/logo.jpeg"
    />
    <>
      <main id="main">
        <div className="content">
          <BackLink />
          <List
            sectionId="notes"
            titleLink="/notes"
            titleText="notes"
            list={notes}
            openNewTab={false}
            header="h1"
          />
        </div>
      </main>
    </>
  </>
);

export default Page;
