import Link from 'next/link';

import { css } from '@emotion/css';
import styled from '@emotion/styled';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import type { ParsedUrlQuery } from 'querystring';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { haradaGoals } from 'data/life-design/goals';
import type { HaradaGoal } from 'data/life-design/goals/types';
import { HaradaChart, PillarSection } from 'src/features/harada';

interface Params extends ParsedUrlQuery {
  goal: string;
}

type GoalLink = { slug: string; name: string };
type Props = {
  goal: HaradaGoal;
  previous: GoalLink | null;
  next: GoalLink | null;
};

const wideClass = css`
  max-width: min(var(--wide-width, 960px), 100%);
`;

const Prose = styled.div`
  max-width: var(--content-width);
  margin: 0 auto;
`;

const Pager = styled.nav`
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-7);
`;

const toLink = (goal?: HaradaGoal): GoalLink | null =>
  goal ? { slug: goal.slug, name: goal.name } : null;

export const getStaticPaths: GetStaticPaths<Params> = () => ({
  paths: haradaGoals.map(({ slug }) => ({ params: { goal: slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props, Params> = ({ params }) => {
  const index = haradaGoals.findIndex(({ slug }) => slug === params!.goal);
  return {
    props: {
      goal: haradaGoals[index],
      previous: toLink(haradaGoals[index - 1]),
      next: toLink(haradaGoals[index + 1]),
    },
  };
};

const Page: NextPage<Props> = ({ goal, previous, next }) => (
  <>
    <Head
      title={`TK —— ${goal.name}: 2027 goal chart`}
      description={`Harada Method chart for ${goal.name}: 8 pillars, 64 actions, with examples and learning techniques.`}
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className={`content ${wideClass}`}>
        <Prose>
          <BackLink href="/life-design/goals" label="Goal charts" />
          <Title text={goal.name} />
          <p>{goal.goal}</p>
          <ul>
            <li>
              <strong>Weekly quota:</strong> {goal.weekly}
            </li>
            <li>
              <strong>Bad-week minimum:</strong> {goal.minimum}
            </li>
          </ul>
        </Prose>

        <HaradaChart goal={goal} />

        <Prose>
          <h2>Start here</h2>
          <p>
            The chart is a menu, not 64 commitments, and it adds nothing to the
            weekly quota. Begin with these three.
          </p>
          <ol>
            {goal.startHere.map(([p, a]) => (
              <li key={`${p}-${a}`}>
                {goal.pillars[p].actions[a]} (
                <a href={`#${goal.pillars[p].id}`}>{goal.pillars[p].title}</a>)
              </li>
            ))}
          </ol>

          <h2>The eight pillars</h2>
          {goal.pillars.map((pillar, index) => (
            <PillarSection key={pillar.id} pillar={pillar} index={index} />
          ))}

          <h2>Weekly rhythm</h2>
          <ul>
            {goal.rhythm.map(({ when, what }) => (
              <li key={when}>
                <strong>{when}:</strong> {what}
              </li>
            ))}
          </ul>

          <h2>Sunday review</h2>
          <ul>
            {goal.review.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Pager aria-label="Other goals">
            <span>
              {previous ? (
                <Link href={`/life-design/goals/${previous.slug}`}>
                  ← {previous.name}
                </Link>
              ) : null}
            </span>
            <span>
              {next ? (
                <Link href={`/life-design/goals/${next.slug}`}>
                  {next.name} →
                </Link>
              ) : null}
            </span>
          </Pager>
        </Prose>
      </div>
    </main>
  </>
);

export default Page;
