import { ComponentProps, FC } from 'react';

import { Layout } from './Layout';

type MicroblogLayoutProps = Omit<ComponentProps<typeof Layout>, 'backLink'>;

/** Article layout for microblog posts: back to /microblog. */
export const MicroblogLayout: FC<MicroblogLayoutProps> = (props) => (
  <Layout {...props} backLink={{ href: '/microblog', label: 'Microblog' }} />
);
