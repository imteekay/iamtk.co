import { RefObject, useEffect, useState } from 'react';

export type Heading = { id: string; text: string; level: 2 | 3 };

export type Section = Heading & { children: Heading[] };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';

/** Group a flat h2/h3 list into h2 sections with their h3 children. */
export const groupHeadings = (headings: Heading[]): Section[] => {
  const sections: Section[] = [];
  headings.forEach((heading) => {
    if (heading.level === 2 || sections.length === 0) {
      sections.push({ ...heading, children: [] });
    } else {
      sections[sections.length - 1].children.push(heading);
    }
  });
  return sections;
};

/**
 * Reads the article's h2/h3 headings from the DOM and gives each a stable id
 * (existing ids are kept), so any post renders a table of contents without
 * changing its MDX.
 */
export const useHeadings = (articleRef: RefObject<HTMLElement>) => {
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    const used = new Set<string>();
    const found: Heading[] = [];

    article
      .querySelectorAll<HTMLHeadingElement>('h2, h3')
      // The "Links out" list, popups, and footnotes are not part of the reading outline.
      .forEach((el) => {
        if (el.closest('.links-out, .lp-pop, [data-footnotes]')) return;
        const text = el.textContent?.trim();
        if (!text) return;

        let id = el.id || slugify(text);
        if (!el.id) {
          const base = id;
          let n = 2;
          while (used.has(id) || document.getElementById(id)) {
            id = `${base}-${n++}`;
          }
          el.id = id;
        }
        used.add(id);
        found.push({ id, text, level: el.tagName === 'H2' ? 2 : 3 });
      });

    setHeadings(found);
  }, [articleRef]);

  return headings;
};

/**
 * The id of the heading the reader is in: the last one whose top has passed
 * ~25% of the viewport. At the very bottom of the page it is the last heading.
 */
export const useActiveHeading = (ids: string[]) => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (ids.length === 0) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.25;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: string | null = null;

      if (atBottom) {
        current = ids[ids.length - 1];
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= line) current = id;
          else break;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
};
