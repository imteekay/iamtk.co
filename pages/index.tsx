import styled from '@emotion/styled';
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

const LayoutFade = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 40px;
  background: linear-gradient(180deg, transparent, var(--color-bg));
  pointer-events: none;
`;

type PageProps = { latest: LatestItem[] };

const Page: NextPage<PageProps> = ({ latest }) => (
  <>
    <Head
      title="TK's website about software engineering, web development, and career in tech"
      description="Learning & Improving with TK: a website about software engineering, web development, and career in tech"
      imageUrl="/logo.jpeg"
    />
    <SkipLink />
    <>
      <main id="main">
        <div className="content">
          <Title text="TK Kinoshita" />
          <About />
          <Latest items={latest} />
          <Series />
          <Projects />
          <Experiments />
        </div>
        <LayoutFade />
      </main>
    </>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => ({
  props: { latest: getLatest() },
});

export default Page;
