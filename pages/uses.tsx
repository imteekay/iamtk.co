import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Uses"
      description="The tools, setup and software I use."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="uses" />
        <p style={{ color: 'var(--color-text-muted)' }}>
          The tools, setup and software I use.
        </p>
        <ul>
          <li>TODO: add tools and setup</li>
        </ul>
      </div>
    </main>
  </>
);

export default Page;
