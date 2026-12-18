import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Writings } from 'Home/components/Writings';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Writings"
      description="Learning & Improving with TK —— Writings"
      imageUrl="/logo.jpeg"
    />
    <>
      <main id="main">
        <div className="content">
          <BackLink />
          <Writings header="h1" />
        </div>
      </main>
    </>
  </>
);

export default Page;
