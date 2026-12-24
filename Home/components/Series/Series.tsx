import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

import { seriesList } from './seriesList';
import { List } from 'Base/components/List';

type Header = 'h1' | 'h2';
type SeriesPropTypes = {
  header?: Header;
  limit?: number;
  showAllLink?: boolean;
};

const AllLink = styled(Link)`
  color: var(--color-text-muted);
  font-size: 14px;
`;

export const Series: FC<SeriesPropTypes> = ({
  header,
  limit,
  showAllLink = false,
}) => {
  const items = limit ? seriesList.slice(0, limit) : seriesList;

  return (
    <>
      <List
        sectionId="series"
        titleLink="/series"
        titleText="Series"
        list={items}
        openNewTab={false}
        header={header}
      />
      {showAllLink ? (
        <AllLink href="/series">all {seriesList.length} series →</AllLink>
      ) : null}
    </>
  );
};

export default Series;
