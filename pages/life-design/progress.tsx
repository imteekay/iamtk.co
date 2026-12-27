import Link from 'next/link';

import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import rawScorecard from 'data/life-design/scorecard-2027.json';
import { STATUS_EMOJI, type Scorecard } from 'src/lib/lifeDesign';

type Props = { scorecard: Scorecard };

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { scorecard: rawScorecard as Scorecard },
});

const GOALS = [
  ['research', 'ML research'],
  ['work', 'Work'],
  ['habits', 'Core habits'],
  ['writing', 'Writing'],
  ['relationships', 'Relationships'],
  ['nutrition', 'Nutrition'],
] as const;

const Page: NextPage<Props> = ({ scorecard }) => (
  <>
    <Head
      title="TK —— Life Design Progress"
      description="Weekly status per goal for Q1 2027: on track, at risk or off track, with the decision taken each week."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="Progress" />
        <p>
          Weekly review for {scorecard.period}. 🟢 on track (≥ 80% of target) ·
          🟡 at risk (50–79%) · 🔴 off track (&lt; 50%). Plan:{' '}
          <Link href="/life-design">Life Design 2027</Link>. Daily habits:{' '}
          <Link href="/habit-tracker">habit tracker</Link>.
        </p>
        {scorecard.weeks.length === 0 ? (
          <p>
            No weekly reviews yet. The first one lands on Sunday, Jan 3, 2027.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Week</th>
                  {GOALS.map(([id, label]) => (
                    <th key={id}>{label}</th>
                  ))}
                  <th>Decision</th>
                </tr>
              </thead>
              <tbody>
                {[...scorecard.weeks].reverse().map((w) => (
                  <tr key={w.week}>
                    <td>{w.week}</td>
                    {GOALS.map(([id]) => (
                      <td key={id}>
                        {w.status[id] ? STATUS_EMOJI[w.status[id]] : '–'}
                      </td>
                    ))}
                    <td>{w.decision ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  </>
);

export default Page;
