import { FC } from 'react';

import { EntryRow, StatusBadge, type MaturityStatus } from 'src/design-system';

type PostPropType = {
  datetime: string;
  link: string;
  title: string;
  description?: string;
  status?: MaturityStatus;
};

export const Post: FC<PostPropType> = ({
  datetime,
  link,
  title,
  description,
  status,
}) => (
  <EntryRow
    datetime={datetime}
    href={link}
    title={title}
    description={description}
    badge={status ? <StatusBadge status={status} /> : undefined}
  />
);
