import type { CSSProperties } from 'react';

import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { Shelf } from 'Home/components/Bookshelf/Shelf/Shelf';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Bookshelf"
      description="A shelf of the books I have read and reviewed."
      imageUrl="/bookshelf.jpg"
    />
    <main id="main">
      <div
        className="content"
        style={{ '--content-max-width': 'var(--wide-width)' } as CSSProperties}
      >
        <BackLink href="/library" label="Library" />
        <Title text="Bookshelf" />
        <Shelf />
      </div>
    </main>
  </>
);

export default Page;
