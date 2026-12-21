import { FC } from 'react';

import { EntryRow } from 'src/design-system';

type PostPropType = {
  datetime: string;
  link: string;
  title: string;
  description?: string;
};

export const Post: FC<PostPropType> = ({
  datetime,
  link,
  title,
  description,
}) => (
  <EntryRow
    datetime={datetime}
    href={link}
    title={title}
    description={description}
  />
);
