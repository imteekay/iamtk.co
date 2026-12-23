import styled from '@emotion/styled';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { TopicPill } from 'Home/components/Commonplace/TopicPill';
import { topicsBySlug } from 'data/commonplace/topics';
import { getAllResources, getResource, Resource } from 'src/lib/commonplace';

const Header = styled.header`
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--space-5);
`;

const MetaRow = styled.div`
  margin-top: var(--space-3);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const TypeBadge = styled.span`
  padding: 1px var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const TopicsRow = styled.div`
  margin-top: var(--space-3);
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Notes = styled.p`
  white-space: pre-wrap;
  color: var(--color-text);
`;

const Page: NextPage<{ resource: Resource }> = ({ resource }) => (
  <>
    <Head
      title={`TK —— Commonplace: ${resource.title}`}
      description={`Notes on ${resource.title}`}
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink href="/commonplace" label="Commonplace Book" />
        <article className="post">
          <Header>
            <Title text={resource.title} variant="article" />
            <MetaRow>
              <TypeBadge>{resource.type}</TypeBadge>
              {resource.author ? <span>{resource.author}</span> : null}
              {resource.author && resource.date ? (
                <span aria-hidden="true">·</span>
              ) : null}
              {resource.date ? (
                <time dateTime={resource.date}>{resource.date}</time>
              ) : null}
              {resource.rating ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{resource.rating}/5</span>
                </>
              ) : null}
              {resource.url ? (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    source ↗
                  </a>
                </>
              ) : null}
            </MetaRow>

            {resource.topics.length > 0 ? (
              <TopicsRow>
                {resource.topics.map((slug) => {
                  const topic = topicsBySlug[slug];
                  return (
                    <TopicPill
                      key={slug}
                      slug={slug}
                      name={topic.name}
                      color={topic.color}
                    />
                  );
                })}
              </TopicsRow>
            ) : null}
          </Header>

          {resource.notes ? <Notes>{resource.notes}</Notes> : null}

          {resource.ideas.length > 0 ? (
            <section aria-labelledby="resource-key-ideas">
              <h2 id="resource-key-ideas">Key ideas</h2>
              <ul>
                {resource.ideas.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {resource.quotes.length > 0 ? (
            <section aria-labelledby="resource-quotes">
              <h2 id="resource-quotes">Quotes</h2>
              {resource.quotes.map((quote) => (
                <blockquote key={quote}>{quote}</blockquote>
              ))}
            </section>
          ) : null}
        </article>
      </div>
    </main>
  </>
);

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getAllResources().map((r) => ({ params: { slug: r.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ resource: Resource }> = async ({
  params,
}) => ({ props: { resource: getResource(String(params?.slug))! } });

export default Page;
