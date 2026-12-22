import { render, screen } from '@testing-library/react';
import { KBarProvider } from 'kbar';
import { describe, expect, it } from 'vitest';

import { BackLink } from 'Base/components/BackLink';
import { Footer } from 'Base/components/Footer';
import { PostAndDate } from 'Base/components/PostAndDate';
import { Title } from 'Base/components/Title';
import { About } from 'Home/components/About';

describe('Core UI components', () => {
  it('renders BackLink with default and custom props', () => {
    const { rerender } = render(<BackLink />);

    const defaultLink = screen.getByTestId('home-link');
    expect(defaultLink).toHaveAttribute('href', '/');
    expect(defaultLink).toHaveTextContent('Home');

    rerender(<BackLink href="/projects" label="Projects" />);
    const customLink = screen.getByTestId('home-link');
    expect(customLink).toHaveAttribute('href', '/projects');
    expect(customLink).toHaveTextContent('Projects');
  });

  it('renders Title as an h1 and forwards custom classes', () => {
    render(<Title text="writings" variant="article" className="custom-h1" />);

    const heading = screen.getByRole('heading', { level: 1, name: 'writings' });
    expect(heading).toHaveClass('custom-h1');
  });

  it('renders PostAndDate with semantic time element and anchor', () => {
    render(
      <ul>
        <PostAndDate
          date="2026-04-01"
          title="Building Deterministic Tests"
          url="/building-deterministic-tests"
        />
      </ul>,
    );

    expect(screen.getByText('2026-04-01').tagName).toBe('TIME');
    const link = screen.getByRole('link', {
      name: 'Building Deterministic Tests',
    });
    expect(link).toHaveAttribute('href', '/building-deterministic-tests');
  });

  it('renders Footer with current year, navigation links, and preview opt-out', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveAttribute('data-preview-off');
    expect(footer).toHaveTextContent(
      `Copyright © ${new Date().getFullYear()} TK`,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute(
      'href',
      '/writings',
    );
    const codeLink = screen.getByRole('link', { name: 'Code' });
    expect(codeLink).toHaveAttribute(
      'href',
      'https://github.com/imteekay/iamtk.co',
    );
    expect(codeLink).toHaveAttribute('target', '_blank');
    expect(codeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders About social links including Kaggle', () => {
    render(
      <KBarProvider>
        <About />
      </KBarProvider>,
    );

    const kaggleLink = screen.getByTitle('kaggle');
    expect(kaggleLink).toHaveAttribute(
      'href',
      'https://www.kaggle.com/iamteekay',
    );
    expect(kaggleLink).toHaveAttribute('target', '_blank');
    expect(kaggleLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByTitle('github')).toHaveAttribute(
      'href',
      'https://github.com/imteekay',
    );
    expect(screen.getByTitle('twitter')).toHaveAttribute(
      'href',
      'https://twitter.com/wordsofteekay',
    );
    expect(screen.getByTitle('goodreads')).toHaveAttribute(
      'href',
      'https://www.goodreads.com/iamteekay',
    );
    expect(screen.getByTitle('substack')).toHaveAttribute(
      'href',
      'https://teekay.substack.com',
    );
  });
});
