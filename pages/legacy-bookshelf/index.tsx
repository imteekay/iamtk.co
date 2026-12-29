import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { Bookshelf } from 'Home/components/Bookshelf/Interactive/Bookshelf';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— 3D Bookshelf"
      description="An interactive 3D shelf of books to explore."
      imageUrl="/bookshelf.jpg"
    />
    <main id="main">
      <div className="content">
        <BackLink href="/bookshelf" label="Bookshelf" />
        <Title text="3D Bookshelf" />
        <Bookshelf />
      </div>
    </main>
  </>
);

export default Page;
