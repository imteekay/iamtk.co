import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { Bookshelf } from 'Home/components/Bookshelf/Interactive/Bookshelf';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Bookshelf"
      description="An interactive shelf of books to explore."
      imageUrl="/bookshelf.jpg"
      noindex
    />
    <main id="main">
      <div className="content">
        <BackLink href="/bookshelf" label="Bookshelf" />
        <Title text="bookshelf" />
        <Bookshelf />
      </div>
    </main>
  </>
);

export default Page;
