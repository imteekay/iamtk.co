import { ComponentProps, FC } from 'react';

import { Layout } from './Layout';

type MicroblogLayoutProps = Omit<
  ComponentProps<typeof Layout>,
  'backLink' | 'showNewsletter'
>;

/** Article layout for microblog posts: back to /microblog, no newsletter pop-up. */
export const MicroblogLayout: FC<MicroblogLayoutProps> = (props) => (
  <Layout
    {...props}
    backLink={{ href: '/microblog', label: 'Microblog' }}
    showNewsletter={false}
  />
);
