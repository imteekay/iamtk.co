import { FC, PropsWithChildren } from 'react';

export const StoryNote: FC<PropsWithChildren> = ({ children }) => (
  <aside className="story-note">{children}</aside>
);
