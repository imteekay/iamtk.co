import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Writings } from 'Home/components/Writings';
import { postsList } from 'Home/components/Writings/postsList';
import { getPostMetadata } from 'src/lib';

type PageProps = { descriptions: Record<string, string> };

const Page: NextPage<PageProps> = ({ descriptions }) => (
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
          <p style={{ color: 'var(--color-text-muted)' }}>
            I share at different levels of polish: microblog (quick thoughts),
            notes (rough, growing), writings (finished posts), and essays and
            series (long form). Polishing takes time, so I publish rough things
            too.
          </p>
          <Writings header="h1" descriptions={descriptions} showFilters />
        </div>
      </main>
    </>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const descriptions: Record<string, string> = {};

  for (const post of postsList) {
    try {
      const { description } = getPostMetadata(post.link.replace(/^\//, ''));
      if (description) descriptions[post.link] = description;
    } catch {
      // post without local metadata: render without subtitle
    }
  }

  return { props: { descriptions } };
};

export default Page;
