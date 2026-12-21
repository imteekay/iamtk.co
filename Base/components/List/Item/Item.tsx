import { FC } from 'react';

import { EntryRow } from 'src/design-system';

export type ItemProps = {
  link: string;
  title: string;
  description: string;
  target?: string;
  rel?: string;
};

export const Item: FC<ItemProps> = ({
  link,
  title,
  description,
  target,
  rel,
}) => (
  <EntryRow
    href={link}
    title={title}
    description={description}
    inlineDescription
    target={target}
    rel={rel}
  />
);
