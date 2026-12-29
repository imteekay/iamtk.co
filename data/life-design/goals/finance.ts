import type { HaradaGoal } from './types';

export const finance: HaradaGoal = {
  slug: 'finance',
  name: 'Finance / FIRE-BR',
  tier: 2,
  short: '12 lessons done and my own FIRE calculator by Mar 31',
  goal: 'By Mar 31, have I finished the 12-week arc, with one concept and one calculation in BRL per week, and built my own FIRE calculator?',
  weekly:
    '1 piece of 45 minutes on Tuesday: one concept and one calculation in BRL.',
  minimum: 'Skip the week. Sunday is the buffer.',
  startHere: [
    [0, 0],
    [7, 0],
    [5, 0],
  ],
  pillars: [
    {
      id: 'safety-net',
      title: 'Emergency fund',
      why: 'It comes first, because every other decision assumes it exists.',
      approach:
        'Define monthly essential costs, choose the number of months, then compare places to keep the money by safety and speed.',
      actions: [
        'List essential monthly costs in private',
        'Compute 3, 6 and 12 months of costs',
        'Define what counts as an emergency',
        'Compare 3 places by risk and access speed',
        'Check how fast a withdrawal arrives',
        'Explain Selic in two sentences',
        'Explain IPCA in two sentences',
        'Write the rule for refilling the fund',
      ],
      example:
        'Invented numbers: essential costs of R$ 5,000 a month times 6 months is R$ 30,000. Saving R$ 1,500 a month, that takes 20 months before interest.',
      technique: {
        id: 'diagnose',
        apply:
          'Before reading, explain Selic, CDI and IPCA with notes closed. Start with the first one that does not come out clearly.',
      },
    },
    {
      id: 'fixed-income',
      title: 'Fixed income',
      why: 'It is the base of most portfolios in Brazil, and the names hide simple differences.',
      approach:
        'Learn Tesouro first. Then compare CDB, LCI and LCA by issuer, rate, term, liquidity and coverage.',
      actions: [
        'Explain the 3 main types of Tesouro',
        'Say what happens when selling early',
        'Compare a CDB with an LCI on net return',
        'Look up the current FGC limits',
        'Read one real term sheet to the end',
        'Convert a yearly rate to a monthly one',
        'Compute the real rate after inflation',
        'Make a table: issuer, term, liquidity',
      ],
      example:
        'Invented rates: 12% a year with 15% tax on the gain leaves 10.2%. A tax-exempt product paying 10.5% wins, if term and risk are equal.',
      technique: {
        id: 'interleaving',
        apply:
          'Learn each product on its own day. Then shuffle six product cards and say which fits which need, and why.',
      },
    },
    {
      id: 'taxes',
      title: 'Taxes',
      why: 'What matters is what is left after tax, and the rules change.',
      approach:
        'Always read the current rule at the official source and write down the date. Old videos are often out of date.',
      actions: [
        'Read the official income tax page',
        'Write down the date of each rule',
        'Learn the table by holding time',
        'Compute the tax on one sale by hand',
        'List which products are exempt today',
        'Learn when I must file a monthly payment',
        'Keep all statements in one folder',
        'Note questions for an accountant',
      ],
      example:
        'Invented numbers: R$ 10,000 becomes R$ 11,000. At a 15% rate, tax applies to the R$ 1,000 gain, so R$ 150, not to the full amount.',
      technique: {
        id: 'worked-example',
        apply:
          'Follow one solved tax example, redo it with other numbers, then compute one from a blank page.',
      },
    },
    {
      id: 'variable-income',
      title: 'Stocks, ETFs, FIIs',
      why: 'Higher expected return comes with losses I must be able to sit through.',
      approach:
        'Understand what is owned, what it costs and how far it has fallen before. No product is chosen during a study piece.',
      actions: [
        'Explain what an ETF owns',
        'Explain where a FII’s income comes from',
        'Compare the fees of 3 funds',
        'Find the largest past fall of one index',
        'Compute the effect of a 1% yearly fee',
        'Say why dividends are not free money',
        'Read one fund’s monthly report',
        'Write what I would do after a 40% fall',
      ],
      example:
        'Invented numbers: R$ 100,000 for 20 years at 6% a year grows to about R$ 321,000. At 5%, after a 1% fee, to about R$ 265,000.',
      technique: {
        id: 'retrieval',
        apply:
          'Explain the product out loud, as if to a friend, without notes. Every "somehow" marks a gap.',
      },
    },
    {
      id: 'allocation',
      title: 'Allocation',
      why: 'The split between classes matters more than picking the perfect product.',
      approach:
        'Decide by goal and time horizon. Write the rule down while calm, because it will be needed when I am not.',
      actions: [
        'Match each goal to a time horizon',
        'Write a target split in percentages',
        'Set a rebalancing date, twice a year',
        'Rebalance with new money first',
        'Compute the split after a 30% stock fall',
        'Count how much sits with one issuer',
        'Write the plan on one page',
        'Wait 7 days before changing the plan',
      ],
      example:
        'Invented split: 70% fixed income and 30% stocks. After stocks fall 30%, stocks are about 23% of the total. The rule says where new money goes.',
      technique: {
        id: 'interleaving',
        apply:
          'Three invented people with different ages and goals. Propose a split for each and defend the differences.',
      },
    },
    {
      id: 'fire-number',
      title: 'FIRE number',
      why: 'It turns a vague wish into a number that can be questioned.',
      approach:
        'Start from yearly spending, then test how sensitive the answer is. The assumptions matter more than the result.',
      actions: [
        'Estimate yearly spending in private',
        'Compute 25 times yearly spending',
        'Repeat it with 30 and 35 times',
        'Use real rates, after inflation',
        'Compute the years to get there',
        'Test a savings rate 5 points higher',
        'List 3 reasons the 4% rule may not fit Brazil',
        'Update the number once a quarter',
      ],
      example:
        'Invented numbers: R$ 4,000 a month is R$ 48,000 a year. Times 25 is R$ 1,200,000. Times 30 is R$ 1,440,000. The multiplier alone adds R$ 240,000.',
      technique: {
        id: 'spacing',
        apply:
          'Recompute the number from a blank page after 1, 3 and 7 weeks. The method has to stick, not the figure.',
      },
    },
    {
      id: 'pension',
      title: 'Pension options',
      why: 'Previdência can be useful or expensive, depending on details that are easy to miss.',
      approach:
        'Compare by tax treatment, fees and flexibility. Start with the public system, then the private plans.',
      actions: [
        'Explain PGBL and VGBL in 3 lines each',
        'Look up my INSS record',
        'Compare the two tax tables',
        'List every fee of one real plan',
        'Learn the rules for moving plans',
        'Check for an employer match',
        'Compare one plan with Tesouro, net of fees',
        'Write when it makes sense for me',
      ],
      example:
        'Invented numbers: a 2% yearly fee on R$ 50,000 is R$ 1,000 every year. A plan at 0.5% costs R$ 250 for the same money.',
      technique: {
        id: 'interleaving',
        apply:
          'PGBL and VGBL are easy to mix up. Learn them a week apart, then sort five invented cases between the two.',
      },
    },
    {
      id: 'calculator',
      title: 'Own calculator',
      why: 'Building it shows whether I understood the other seven pillars.',
      approach:
        'Start with one formula in week 1 and add one piece per lesson. Keep the real numbers out of any public file.',
      actions: [
        'Create the file in week 1',
        'Add 1 calculation per weekly piece',
        'Write the unit next to every input',
        'Check one result by hand every time',
        'Compare with one public calculator',
        'Separate nominal from real rates',
        'Test extremes: 0% return, 50 years',
        'Publish with invented numbers only',
      ],
      example:
        'Check by hand: R$ 1,000 at 1% a month for 12 months gives R$ 1,126.83. If the file says R$ 1,120, it is using simple interest.',
      technique: {
        id: 'mastery-rule',
        apply:
          'Done means I can rebuild the main formula in an empty file, and it matches a public calculator on three test cases.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Tue 20:30',
      what: '45 minutes: one concept, one calculation, one line of notes',
    },
    {
      when: 'Sun',
      what: 'Buffer if Tuesday was missed; choose next week’s resource',
    },
  ],
  review: [
    'Did the piece happen, and is there a calculation to show for it?',
    'Recall last week’s concept in two sentences before choosing the next.',
    'These are study notes with invented numbers, not financial advice.',
    'A missed week moves the arc by one week. Do not do two lessons at once.',
  ],
};
