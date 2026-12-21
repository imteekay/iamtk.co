import { EntryRow } from 'src/design-system';

interface PostAndDatePropTypes {
  date: string;
  title: string;
  url: string;
}

export const PostAndDate = ({ date, title, url }: PostAndDatePropTypes) => (
  <EntryRow datetime={date} href={url} title={title} />
);
