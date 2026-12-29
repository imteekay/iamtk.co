import { mediaQuery } from 'Base/mediaQuery';

const HOVER = '(hover: hover) and (pointer: fine)';

/** Wide screens with a mouse: hover previews next to the shelf. */
export const desktopHover = `${mediaQuery.lg} and ${HOVER}`;

export const desktopHoverQuery = desktopHover.replace('@media ', '');
