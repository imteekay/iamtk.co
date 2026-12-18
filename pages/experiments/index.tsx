import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Experiments } from 'Home/components/Experiments/Experiments';

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Experiments"
      description="Learning & Improving with TK —— Experiments"
      imageUrl="/logo.jpeg"
    />

    <main id="main">
      <div className="content">
        <BackLink />
        <Experiments />
      </div>
    </main>
  </>
);

export default Page;
