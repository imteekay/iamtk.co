import type { GetStaticProps, NextPage } from 'next';

import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { About } from 'Home/components/About';
import { Experiments } from 'Home/components/Experiments';
import { Latest } from 'Home/components/Latest';
import { Projects } from 'Home/components/Projects';
import { Series } from 'Home/components/Series';
import { SkipLink } from 'Home/components/SkipLink';
import { getLatest, LatestItem } from 'src/lib/getLatest';

type PageProps = { latest: LatestItem[] };

const Page: NextPage<PageProps> = ({ latest }) => (
  <>
    <Head
      title="TK's website about software engineering, web development, and career in tech"
      description="Learning & Improving with TK: a website about software engineering, web development, and career in tech"
      imageUrl="/logo.jpeg"
    />
    <SkipLink />
    <main id="main">
      <div className="content">
        <Title text="TK Kinoshita" />
        <About />
        <Latest items={latest} />
        <Series />
        <Projects />
        <Experiments />
      </div>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => ({
  props: { latest: getLatest() },
});

export default Page;
