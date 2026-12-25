import Link from 'next/link';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Writings } from 'Home/components/Writings';
import { postsList } from 'Home/components/Writings/postsList';
import type { MaturityStatus } from 'src/design-system';
import { getPostMetadata } from 'src/lib';
import { getAllNotes } from 'src/lib/notes';
import { getAllPapers } from 'src/lib/papers';

type PageProps = {
  descriptions: Record<string, string>;
  statuses: Record<string, MaturityStatus>;
  paperCount: number;
  noteCount: number;
};

const SubtrackGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  margin: var(--space-4) 0 var(--space-5);

  @media (min-width: 576px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const SubtrackCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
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

const Page: NextPage<PageProps> = ({
  descriptions,
  statuses,
  paperCount,
  noteCount,
}) => (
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
            notes &amp; lab notebook (ML research experiments and learnings),
            paper readings (ML paper breakdowns), writings (finished posts), and
            essays and series (long form). Polishing takes time, so I publish
            rough things too.
          </p>
          <SubtrackGrid>
            <SubtrackCard href="/papers" data-preview-off>
              <SubtrackHeader>
                <SubtrackTitle>Paper Reading →</SubtrackTitle>
                <SubtrackMeta>
                  {paperCount} {paperCount === 1 ? 'paper' : 'papers'}
                </SubtrackMeta>
              </SubtrackHeader>
              <SubtrackDescription>
                Technical ML paper notes, architecture breakdowns, and reading
                takeaways.
              </SubtrackDescription>
            </SubtrackCard>
            <SubtrackCard href="/notes" data-preview-off>
              <SubtrackHeader>
                <SubtrackTitle>Notes &amp; Lab Notebook →</SubtrackTitle>
                <SubtrackMeta>
                  {noteCount} {noteCount === 1 ? 'note' : 'notes'}
                </SubtrackMeta>
              </SubtrackHeader>
              <SubtrackDescription>
                Machine learning research experiments and learnings, tracked by
                maturity.
              </SubtrackDescription>
            </SubtrackCard>
          </SubtrackGrid>
          <Writings
            header="h1"
            descriptions={descriptions}
            statuses={statuses}
            showFilters
          />
        </div>
      </main>
    </>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const descriptions: Record<string, string> = {};
  const statuses: Record<string, MaturityStatus> = {};

  for (const post of postsList) {
    try {
      const { description, status } = getPostMetadata(
        post.link.replace(/^\//, ''),
      );
      if (description) descriptions[post.link] = description;
      if (status) statuses[post.link] = status;
    } catch {
      // post without local metadata: render without subtitle/status
    }
  }

  return {
    props: {
      descriptions,
      statuses,
      paperCount: getAllPapers().length,
      noteCount: getAllNotes().length,
    },
  };
};

export default Page;
