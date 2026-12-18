import { FC } from 'react';

import styled from '@emotion/styled';

import { bookshelfList } from './bookshelfList';
import { Title } from 'Base/components/Title';
import { mediaQuery } from 'Base/mediaQuery';

const TableWrapper = styled.div`
  overflow-x: auto;

  /* Phones: stack each book as a card instead of a 3-column table. */
  ${mediaQuery.xs} {
    table,
    tbody,
    tr,
    td {
      display: block;
      width: 100%;
    }

    colgroup,
    tr:first-of-type {
      display: none;
    }

    tr {
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      margin-bottom: var(--space-3);
      padding: var(--space-3);
    }

    td {
      border: 0;
      padding: 0;
    }

    td:not(:first-of-type) {
      font-size: 13px;
      color: var(--color-text-muted);
    }
  }
`;

const Table = styled.table`
  border-radius: 1px;
  width: 100%;
`;

const Tr = styled.tr``;

const Th = styled.th`
  overflow: hidden;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-collapse: collapse;
  border-radius: 1px;
`;

const Td = styled.td`
  overflow: hidden;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-collapse: collapse;
  border-radius: 1px;
`;

const NoTextDecorationLink = styled.a`
  text-decoration: none;
`;

const Columns = () => (
  <colgroup>
    <col style={{ width: '55%' }} />
    <col style={{ width: '25%' }} />
    <col style={{ width: '14%' }} />
  </colgroup>
);

export const Bookshelf: FC = () => (
  <>
    <Title text="bookshelf" />
    <TableWrapper>
      <Table>
        <Columns />
        <Tr>
          <Th>Title</Th>
          <Th>Author</Th>
          <Th>Review</Th>
        </Tr>
        {bookshelfList.map((book) => (
          <Tr key={book.title}>
            <Td>
              {book.link ? <a href={book.link}>{book.title}</a> : book.title}
            </Td>
            <Td>{book.author}</Td>
            <Td>
              {book.reviewLink ? (
                <NoTextDecorationLink href={book.reviewLink} target="_blank">
                  {book.stars}
                </NoTextDecorationLink>
              ) : (
                book.stars
              )}
            </Td>
          </Tr>
        ))}
      </Table>
    </TableWrapper>
  </>
);
