import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Bookshelf } from 'Home/components/Bookshelf/Bookshelf';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Bookshelf"
      description="Learning & Improving with TK —— Bookshelf"
      imageUrl="/bookshelf.jpg"
    />
    <>
      <main id="main">
        <div className="content">
          <BackLink />
          <Bookshelf />
        </div>
      </main>
    </>
  </>
);

export default Page;
