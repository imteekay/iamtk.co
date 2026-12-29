import Link from 'next/link';

import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { haradaGoals, techniques } from 'data/life-design/goals';

const TIERS = [
  [1, 'Tier 1: protected daily'],
  [2, 'Tier 2: weekly quota'],
] as const;

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— 2027 Goal Charts"
      description="My 2027 goals broken down with the Harada Method: one goal, 8 pillars and 64 actions per chart."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink href="/life-design" label="Life Design 2027" />
        <Title text="Goal charts" />
        <p>
          Each 2027 goal, broken down with the Open Window 64 chart from the
          Harada Method: one goal in the middle, eight pillars around it, and
          eight actions for each pillar.
        </p>

        {TIERS.map(([tier, label]) => (
          <section key={tier} aria-labelledby={`tier-${tier}`}>
            <h2 id={`tier-${tier}`}>{label}</h2>
            <ul>
              {haradaGoals
                .filter((goal) => goal.tier === tier)
                .map((goal) => (
                  <li key={goal.slug}>
                    <Link href={`/life-design/goals/${goal.slug}`}>
                      {goal.name}
                    </Link>
                    : {goal.short}
                  </li>
                ))}
            </ul>
          </section>
        ))}

        <h2>How to read a chart</h2>
        <ol>
          <li>
            <strong>Center cell:</strong> the main goal. On the deadline the
            answer is yes or no.
          </li>
          <li>
            <strong>Around it:</strong> eight pillars, the skills, habits and
            conditions the goal depends on.
          </li>
          <li>
            <strong>Outer blocks:</strong> each pillar moves to the middle of
            its own block, surrounded by eight actions I control.
          </li>
        </ol>

        <h2>How to fill one</h2>
        <ol>
          <li>Write the goal so that a stranger could check it.</li>
          <li>
            Ask what would make it fail. Most of the pillars are the answers.
          </li>
          <li>
            Write actions with an amount, a time or a trigger. “Run 30 minutes
            on Tuesday” is an action; “get fitter” is not.
          </li>
          <li>
            Leave outcomes out of the outer cells. I can send a draft on Friday,
            but I cannot decide that people like it.
          </li>
          <li>
            Start with three actions. Add another when those need no effort to
            remember.
          </li>
          <li>
            On Sunday, swap any action that was skipped two weeks in a row.
          </li>
        </ol>

        <h2>Learning techniques</h2>
        <p>
          Every pillar names one technique and how to use it there. They come
          from my notes on{' '}
          <Link href="/commonplace/r/effective-learning">
            effective learning
          </Link>{' '}
          and{' '}
          <Link href="/commonplace/r/memory-systems-and-card-craft">
            card craft
          </Link>
          . The evidence behind them is mostly about studying known material;
          using them for habits and relationships is my own extension.
        </p>
        {techniques.map((technique) => (
          <section
            key={technique.id}
            id={technique.id}
            aria-labelledby={`${technique.id}-title`}
          >
            <h3 id={`${technique.id}-title`}>{technique.name}</h3>
            <p>
              {technique.what} {technique.how}
            </p>
          </section>
        ))}
      </div>
    </main>
  </>
);

export default Page;
