import styled from '@emotion/styled';
import { GetStaticProps } from 'next';
import { ActivityCalendar } from 'react-activity-calendar';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import absWorkout from 'data/habit-tracker/abs-workout';
import backWorkout from 'data/habit-tracker/back-workout';
import drinkWater from 'data/habit-tracker/drink-water';
import meditation from 'data/habit-tracker/meditation';
import moisturizer from 'data/habit-tracker/moisturizer';
import plyometrics from 'data/habit-tracker/plyometrics';
import practiceGuitar from 'data/habit-tracker/practice-guitar';
import readBook from 'data/habit-tracker/read-book';
import running from 'data/habit-tracker/running';
import studyMl from 'data/habit-tracker/study-ml';
import sunscreen from 'data/habit-tracker/sunscreen';

type Activity = { date: string; count: number; level: number };

type HabitData = Record<string, Activity[]>;

type Props = {
  data: HabitData;
};

export const getStaticProps: GetStaticProps<Props> = () => {
  return {
    props: {
      data: {
        sunscreen,
        'study-ml': studyMl,
        'back-workout': backWorkout,
        'abs-workout': absWorkout,
        plyometrics,
        running,
        'practice-guitar': practiceGuitar,
        'read-book': readBook,
        'drink-water': drinkWater,
        moisturizer,
        meditation,
      },
    },
  };
};

const CalendarScroller = styled.div`
  overflow-x: auto;
  padding-bottom: var(--space-2);
  margin-bottom: var(--space-5);
  -webkit-overflow-scrolling: touch;
`;

const HabitTitle = styled.h2`
  font-size: 1.1em;
  text-transform: capitalize;
  margin: var(--space-5) 0 var(--space-2);
`;

export default function HabitTracker({ data }: Props) {
  return (
    <>
      <Head
        title="TK —— Habit Tracker"
        description="Learning & Improving with TK —— Habit Tracker"
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className="content" style={{ maxWidth: 'min(960px, 100%)' }}>
          <BackLink href="/projects" label="Projects" />
          <Title text="habit tracker" />
          {Object.entries(data).map(([habit, entry]) => (
            <section key={habit}>
              <HabitTitle>{habit.replace(/-/g, ' ')}</HabitTitle>
              <CalendarScroller>
                <ActivityCalendar
                  data={entry}
                  showMonthLabels
                  blockSize={11}
                  blockMargin={3}
                  fontSize={12}
                />
              </CalendarScroller>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
