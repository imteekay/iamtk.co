import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Now"
      description="What I'm focused on at the moment."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="now" />
        <p style={{ color: 'var(--color-text-muted)' }}>
          What I&apos;m focused on at the moment.
        </p>
        <ul>
          <li>TODO: add what I&apos;m focused on</li>
        </ul>
      </div>
    </main>
  </>
);

export default Page;
