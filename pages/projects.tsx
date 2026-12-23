import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Projects } from 'Home/components/Projects';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Projects"
      description="Learning & Improving with TK —— Projects"
      imageUrl="/logo.jpeg"
    />
    <>
      <main id="main">
        <div className="content">
          <BackLink />
          <Projects header="h1" />
        </div>
      </main>
    </>
  </>
);

export default Page;
