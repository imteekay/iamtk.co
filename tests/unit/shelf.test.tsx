import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { Shelf } from 'Home/components/Bookshelf/Shelf/Shelf';
import type { ShelfBook } from 'data/bookshelf/books';

const book = (id: string, year: number): ShelfBook => ({
  id,
  title: id,
  author: 'Some Author',
  pages: 300,
  binding: 'black',
  ink: 'white',
  year,
  goodreadsHref: 'https://www.goodreads.com/book/show/1',
});

const books = [book('Alpha', 2024), book('Beta', 2025), book('Gamma', 2024)];
const spine = (title: string) =>
  screen.getByRole('button', { name: `${title}, Some Author` });
// jsdom ignores the desktop media query, so the panel counts as hidden.
const heading = () =>
  screen.getByRole('heading', { level: 2, hidden: true }).textContent;

describe('Shelf year filter', () => {
  beforeAll(() => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  });

  afterEach(() => {
    window.location.hash = '';
  });

  it('keeps every book on the shelf but disables other years', async () => {
    render(<Shelf books={books} />);

    fireEvent.click(screen.getByRole('button', { name: '2024' }));

    await waitFor(() => expect(spine('Beta')).toBeDisabled());
    expect(spine('Alpha')).toBeEnabled();
    expect(window.location.hash).toBe('#2024');
    expect(screen.getByText('2024 · 1 / 2')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Next book'));
    expect(heading()).toBe('Gamma');
  });

  it('opens on the year in the URL', async () => {
    window.location.hash = '#2025';
    render(<Shelf books={books} />);

    await waitFor(() => expect(heading()).toBe('Beta'));
    expect(screen.getByRole('button', { name: '2025' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('hides the filter when no book has a year', () => {
    render(<Shelf books={books.map(({ year, ...rest }) => rest)} />);

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});
