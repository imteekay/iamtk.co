import type { GetStaticProps, NextPage } from 'next';

import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { About } from 'Home/components/About';
import { Latest } from 'Home/components/Latest';
import { Rooms } from 'Home/components/Rooms';
import { Series } from 'Home/components/Series';
import { SkipLink } from 'Home/components/SkipLink';
import { getLatest, LatestItem } from 'src/lib/getLatest';

type PageProps = { latest: LatestItem[] };

const Page: NextPage<PageProps> = ({ latest }) => (
  <>
    <Head
      title="TK Kinoshita — Machine learning, mathematics, and software engineering"
      description="Personal website of TK Kinoshita: technical writing on machine learning, mathematics, and software engineering, plus stories and a personal library."
      imageUrl="/logo.jpeg"
    />
    <SkipLink />
    <main id="main">
      <div className="content">
        <Title text="TK Kinoshita" />
        <About />
        <Latest items={latest} />
        <Series limit={6} showAllLink />
        <Rooms />
      </div>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => ({
  props: { latest: getLatest() },
});

export default Page;
