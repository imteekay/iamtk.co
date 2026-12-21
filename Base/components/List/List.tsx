import Link from 'next/link';
import { FC } from 'react';

import { Item, ItemProps } from './Item';
import { titleLinkStyle } from './style';
import { Title } from 'Base/components/Title';
import { titleStyle } from 'Base/components/Title/style';
import { EntryList } from 'src/design-system';

type Header = 'h1' | 'h2';

type ListPropType = {
  sectionId: string;
  titleLink: string;
  titleText: string;
  list: ItemProps[];
  openNewTab: boolean;
  header?: Header;
};

export const List: FC<ListPropType> = ({
  sectionId,
  titleLink,
  titleText,
  list,
  openNewTab,
  header = 'h2',
}) => {
  const isInternal = titleLink.startsWith('/') && !titleLink.startsWith('//');

  return (
    <section id={sectionId}>
      {header === 'h2' ? (
        isInternal && !openNewTab ? (
          <Link href={titleLink} passHref style={titleLinkStyle}>
            <h2 className={titleStyle}>{titleText}</h2>
          </Link>
        ) : openNewTab ? (
          <a
            href={titleLink}
            target="_blank"
            rel="noopener noreferrer"
            style={titleLinkStyle}
          >
            <h2 className={titleStyle}>{titleText}</h2>
          </a>
        ) : (
          <a href={titleLink} style={titleLinkStyle}>
            <h2 className={titleStyle}>{titleText}</h2>
          </a>
        )
      ) : (
        <Title text={titleText} />
      )}
      <EntryList>
        {list.map((item) => (
          <Item
            key={item.link}
            title={item.title}
            description={item.description}
            link={item.link}
            target={item.target}
            rel={item.rel}
          />
        ))}
      </EntryList>
    </section>
  );
};
