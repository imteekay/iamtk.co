import type { CSSProperties } from 'react';

import type { NextPage } from 'next';

import { Head } from 'Base/components/Head';
import { Shelf } from 'Home/components/Bookshelf/Shelf/Shelf';
import { books } from 'data/bookshelf/books';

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
        style={{ '--content-max-width': '1100px' } as CSSProperties}
      >
        <Shelf books={books} />
      </div>
    </main>
  </>
);

export default Page;
