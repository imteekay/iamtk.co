import { FC } from 'react';

import { projectsList } from './projectsList';
import { List } from 'Base/components/List';

type Header = 'h1' | 'h2';
type ProjectsPropTypes = { header?: Header };

export const Projects: FC<ProjectsPropTypes> = ({ header }) => (
  <List
    sectionId="projects"
    titleLink="https://github.com/imteekay"
    titleText="Projects"
    list={projectsList}
    openNewTab
    header={header}
  />
);
