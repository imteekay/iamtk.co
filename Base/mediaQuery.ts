/**
 * Breakpoints — the single source of truth (mirrored in styles/globals.css).
 * mobile < 576px · tablet 576–991px · desktop >= 992px.
 * `xs` targets phones only; `sm`/`md`/`lg`/`xl` are min-width.
 */
type Breakpoints = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type MediaQuery = Record<Breakpoints, string>;

export const mediaQuery: MediaQuery = {
  xs: '@media (max-width: 575px)',
  sm: '@media (min-width: 576px)',
  md: '@media (min-width: 768px)',
  lg: '@media (min-width: 992px)',
  xl: '@media (min-width: 1200px)',
};
