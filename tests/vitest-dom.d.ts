import type { TestingLibraryMatchers } from '@testing-library/jest-dom/types/matchers';

declare global {
  namespace jest {
    interface Matchers<R, T = Record<string, unknown>>
      extends TestingLibraryMatchers<any, R> {}
  }
}
