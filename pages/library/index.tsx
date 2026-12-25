import Link from 'next/link';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { bookshelfList } from 'Home/components/Bookshelf/bookshelfList';
import { reviewedBooks } from 'data/bookshelf/sampleBooks';
import { habitRegistry } from 'data/habit-tracker/registry';
import { syllabiList } from 'data/syllabi';
import { EntryList, EntryRow } from 'src/design-system';
import { getNestedPaths, getNestedPostMetadata } from 'src/lib';
import { getAllResources, getTopicSummaries } from 'src/lib/commonplace';

type LibraryRoom = {
  href: string;
  name: string;
  description: string;
  meta: string;
};

type EssayItem = {
  href: string;
  title: string;
  date: string;
  description?: string;
};

type PageProps = {
  rooms: LibraryRoom[];
  essays: EssayItem[];
};

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-6);
  color: var(--color-text-muted);
`;

const Section = styled.section`
  margin-top: var(--space-6);
`;

const SectionHeading = styled.h2`
  margin: 0 0 var(--space-3);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

const RoomStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
`;

const RoomCard = styled(Link)`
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

const RoomHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
`;

const RoomName = styled.h3`
  margin: 0;
  font-size: var(--text-md);
  font-weight: 700;
  color: var(--color-heading);
`;

const RoomMeta = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const RoomDescription = styled.p`
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const ARCHIVE_LINKS = [
  {
    href: '/notes',
    title: 'Notes & Lab Notebook',
    description:
      'Machine learning research experiments and what I learned from them',
  },
  {
    href: '/microblog',
    title: 'Microblog',
    description: 'Short thoughts, quotes, and quick reflections',
  },
  {
    href: '/bookshelf/2023-booklist',
    title: '2023 Booklist',
    description: 'Reading log and takeaways from a year of books',
  },
  {
    href: '/tags',
    title: 'Tags',
    description: 'Browse writings and notes grouped by topic',
  },
];

const Page: NextPage<PageProps> = ({ rooms, essays }) => (
  <>
    <Head
      title="TK —— Library"
      description="Bookshelf, commonplace book, habit tracker, and essays on learning and life systems."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="Library" />
        <Intro>
          Books, distilled ideas, daily habits, and essays on learning systems —
          the personal knowledge shelves alongside technical writing.
        </Intro>

        <section aria-labelledby="library-rooms">
          <SectionHeading id="library-rooms">rooms</SectionHeading>
          <RoomStack data-preview-off>
            {rooms.map((room) => (
              <RoomCard key={room.href} href={room.href}>
                <RoomHeader>
                  <RoomName>{room.name}</RoomName>
                  <RoomMeta>{room.meta}</RoomMeta>
                </RoomHeader>
                <RoomDescription>{room.description}</RoomDescription>
              </RoomCard>
            ))}
          </RoomStack>
        </section>

        {essays.length > 0 ? (
          <Section aria-labelledby="library-essays">
            <SectionHeading id="library-essays">
              essays on learning &amp; systems
            </SectionHeading>
            <EntryList>
              {essays.map((essay) => (
                <EntryRow
                  key={essay.href}
                  href={essay.href}
                  title={essay.title}
                  datetime={essay.date}
                  description={essay.description}
                />
              ))}
            </EntryList>
          </Section>
        ) : null}

        <Section aria-labelledby="library-archives">
          <SectionHeading id="library-archives">
            notes &amp; archives
          </SectionHeading>
          <EntryList>
            {ARCHIVE_LINKS.map((item) => (
              <EntryRow
                key={item.href}
                href={item.href}
                title={item.title}
                description={item.description}
                inlineDescription
              />
            ))}
          </EntryList>
        </Section>
      </div>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const resources = getAllResources();
  const topicSummaries = getTopicSummaries(resources);
  const exploredTopics = topicSummaries.filter(
    (topic) => topic.resourceCount > 0,
  ).length;
  const totalIdeas = topicSummaries.reduce(
    (sum, topic) => sum + topic.ideaCount,
    0,
  );
  const activeHabits = habitRegistry.filter(
    (habit) => habit.status === 'active',
  ).length;

  const totalSyllabiSteps = syllabiList.reduce(
    (sum, track) => sum + track.steps.length,
    0,
  );

  const rooms: LibraryRoom[] = [
    {
      href: '/syllabi',
      name: 'Reading Syllabi',
      description:
        'Ordered, shareable study paths connecting paper readings, ML posts, series, notes, and books.',
      meta: `${syllabiList.length} tracks · ${totalSyllabiSteps} items`,
    },
    {
      href: '/bookshelf',
      name: 'Bookshelf',
      description:
        'An interactive 3D shelf of books I have read, reviewed, and returned to.',
      meta: `${reviewedBooks.length} reviewed · ${bookshelfList.length} logged`,
    },
    {
      href: '/commonplace',
      name: 'Commonplace Book',
      description:
        'Distilled ideas, verbatim quotes, and source notes mapped across topics.',
      meta: `${resources.length} resources · ${totalIdeas} ideas · ${exploredTopics}/${topicSummaries.length} topics`,
    },
    {
      href: '/habit-tracker',
      name: 'Habit Tracker',
      description:
        'Daily activity calendars across health, fitness, learning, and mindfulness.',
      meta: `${activeHabits} active · ${habitRegistry.length} tracked`,
    },
  ];

  const essays: EssayItem[] = getNestedPaths('essay')
    .map(({ params }) => {
      const slug = String(params.essay);
      const metadata = getNestedPostMetadata('essay', slug);
      const cleanDescription = metadata.description?.replace(/^Essay:\s*/i, '');

      return {
        href: `/essays/${slug}`,
        title: metadata.title,
        date: String(metadata.date).slice(0, 10),
        ...(cleanDescription && cleanDescription !== metadata.title
          ? { description: cleanDescription }
          : {}),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return { props: { rooms, essays } };
};

export default Page;
