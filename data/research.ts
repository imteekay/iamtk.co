export type ResearchExplorationLink = {
  label: string;
  href: string;
};

export type ResearchDirection = {
  index: string;
  eyebrow: string;
  question: string;
  explorations: ResearchExplorationLink[];
};

export type StartHereItem = {
  title: string;
  href: string;
  note: string;
};

export const openResearchIntro =
  'I work in industry as an ML engineer and data scientist while preparing to start my MSc research at USP. This site is my open notebook — documenting the questions I am studying, from-scratch implementations, and paper readings in public.';

export const researchDirections: ResearchDirection[] = [
  {
    index: '01',
    eyebrow: 'Sequence & Foundation Models',
    question:
      'How do self-attention, positional representations, and finetuning behave when built and dissected from first principles?',
    explorations: [
      {
        label: 'Self-Attention & GPT from Scratch',
        href: '/self-attention-foundation-models-and-the-gpt-architecture-from-scratch',
      },
      {
        label: 'Finetuning Foundation Models',
        href: '/finetuning-foundation-models',
      },
      {
        label: 'nuFormer paper notes',
        href: '/papers/your-spending-needs-attention',
      },
    ],
  },
  {
    index: '02',
    eyebrow: 'ML for Biology & Healthcare',
    question:
      'How can deep representation learning be applied rigorously to biological sequences, medical imaging, and scientific domains?',
    explorations: [
      {
        label: 'Protein Function Prediction',
        href: '/deep-learning-for-biology-predicting-protein-functions-from-sequences',
      },
      {
        label: 'Chest X-Ray Diagnosis',
        href: '/deep-learning-for-healthcare-chest-x-ray-medical-diagnosis',
      },
      {
        label: 'Biology & Healthcare Learning Path',
        href: '/ai-ml-for-biology-and-healthcare-a-learning-path',
      },
    ],
  },
  {
    index: '03',
    eyebrow: 'Mathematical Foundations & Systems',
    question:
      'What mathematical intuition and engineering discipline bridge theoretical ML concepts with reliable implementations?',
    explorations: [
      {
        label: 'Mathematics for ML',
        href: '/series/mathematics-for-machine-learning',
      },
      {
        label: 'Mastering PyTorch',
        href: '/mastering-pytorch-from-linear-regression-to-computer-vision',
      },
      {
        label: 'Introduction to ML',
        href: '/series/introduction-to-machine-learning',
      },
    ],
  },
];

export const startHerePath: StartHereItem[] = [
  {
    title:
      'Self-Attention, Foundation Models, and the GPT Architecture from Scratch',
    href: '/self-attention-foundation-models-and-the-gpt-architecture-from-scratch',
    note: 'Implementing transformers and causal self-attention step by step in PyTorch.',
  },
  {
    title: 'Finetuning Foundation Models',
    href: '/finetuning-foundation-models',
    note: 'Adapting pretrained LLMs with classification heads and practical training loops.',
  },
  {
    title: 'Your Spending Needs Attention (Paper Reading)',
    href: '/papers/your-spending-needs-attention',
    note: 'Architecture breakdown of Nubank’s nuFormer for financial transaction sequences.',
  },
  {
    title:
      'Deep Learning for Biology: Predicting Protein Functions from Sequences',
    href: '/deep-learning-for-biology-predicting-protein-functions-from-sequences',
    note: 'Applying sequence deep learning to biological data and protein representations.',
  },
  {
    title: 'Mathematics for Machine Learning',
    href: '/series/mathematics-for-machine-learning',
    note: 'Ongoing first-principles notes on linear algebra, calculus, and statistics.',
  },
];
