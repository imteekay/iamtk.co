import Link from 'next/link';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Writings } from 'Home/components/Writings';
import { postsList } from 'Home/components/Writings/postsList';
import { getPostMetadata } from 'src/lib';
import { getAllPapers } from 'src/lib/papers';

type PageProps = {
  descriptions: Record<string, string>;
  paperCount: number;
};

const SubtrackCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin: var(--space-4) 0 var(--space-5);
  padding: var(--space-4);
  text-decoration: none;
  color: inherit;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
      background: var(--color-surface-hover);
    }
  }
`;

const SubtrackHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
`;

const SubtrackTitle = styled.span`
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-heading);
`;

const SubtrackMeta = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const SubtrackDescription = styled.span`
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-muted);
`;

const Page: NextPage<PageProps> = ({ descriptions, paperCount }) => (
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
            notes (rough, growing), paper readings (ML paper summaries),
            writings (finished posts), and essays and series (long form).
            Polishing takes time, so I publish rough things too.
          </p>
          <SubtrackCard href="/papers" data-preview-off>
            <SubtrackHeader>
              <SubtrackTitle>Paper Reading →</SubtrackTitle>
              <SubtrackMeta>
                {paperCount} {paperCount === 1 ? 'paper' : 'papers'}
              </SubtrackMeta>
            </SubtrackHeader>
            <SubtrackDescription>
              Technical ML paper notes, architecture breakdowns, and personal
              reading takeaways.
            </SubtrackDescription>
          </SubtrackCard>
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

  return {
    props: {
      descriptions,
      paperCount: getAllPapers().length,
    },
  };
};

export default Page;
