import Link from 'next/link';
import { FC } from 'react';

import { Post } from './Post';
import { postsList } from './postsList';
import { titleLinkStyle } from './style';
import { Title } from 'Base/components/Title';
import { titleStyle } from 'Base/components/Title/style';
import { EntryList } from 'src/design-system';

type Header = 'h1' | 'h2';
type WritingsPropTypes = {
  header?: Header;
  descriptions?: Record<string, string>;
};

export const Writings: FC<WritingsPropTypes> = ({
  header = 'h2',
  descriptions = {},
}) => (
  <section id="writings">
    {header === 'h1' ? (
      <Title text="writings" />
    ) : (
      <Link href="/writings" passHref style={titleLinkStyle}>
        <h2 className={titleStyle}>writings</h2>
      </Link>
    )}
    <EntryList>
      {postsList.map((post) => (
        <Post
          key={post.title}
          datetime={post.datetime}
          link={post.link}
          title={post.title}
          description={descriptions[post.link]}
        />
      ))}
    </EntryList>
  </section>
);
