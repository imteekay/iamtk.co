import type { NextPage } from 'next';

import { HomeLink } from 'Base/Article/HomeLink';
import { Head } from 'Base/components/Head';
import { Navbar } from 'Base/components/Navbar';
import { Bookshelf } from 'Home/components/Bookshelf/Interactive/Bookshelf';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Bookshelf"
      description="An interactive shelf of books to explore."
      imageUrl="/bookshelf.jpg"
      noindex
    />
    <Navbar />
    <main id="main">
      <div className="content">
        <HomeLink />
        <h1>Bookshelf</h1>
        <Bookshelf />
      </div>
    </main>
  </>
);

export default Page;
