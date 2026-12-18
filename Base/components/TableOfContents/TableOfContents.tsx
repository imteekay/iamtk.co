import { FC, MouseEvent, RefObject, useEffect, useRef, useState } from 'react';

import { groupHeadings, useActiveHeading, useHeadings } from './useHeadings';

type Props = { articleRef: RefObject<HTMLElement> };

const MIN_SECTIONS = 3;
const DESKTOP_QUERY = '(min-width: 992px)';

const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Long smooth scrolls drift while images above load, so only short hops animate.
  const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 3;
  el.scrollIntoView({
    behavior: reduce || far ? 'auto' : 'smooth',
    block: 'start',
  });
  window.history.replaceState(null, '', `#${id}`);
};

/**
 * Desktop: a fixed rail to the left of the article. Dots show where you are,
 * the active h2 expands its h3s. When the margin is too narrow it collapses to
 * dots only and opens on hover/focus. Mobile: a "Contents" disclosure above the
 * article that also names the section being read.
 */
export const TableOfContents: FC<Props> = ({ articleRef }) => {
  const headings = useHeadings(articleRef);
  const sections = groupHeadings(headings);
  const active = useActiveHeading(headings.map((h) => h.id));
  const navRef = useRef<HTMLElement>(null);

  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(true);

  // Place the rail beside the article, and decide compact / hidden.
  useEffect(() => {
    const article = articleRef.current;
    const nav = navRef.current;
    if (!article || !nav || sections.length < MIN_SECTIONS) return undefined;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    let frame = 0;

    const place = () => {
      frame = 0;
      if (!desktop.matches) {
        setHidden(true);
        return;
      }
      const rect = article.getBoundingClientRect();
      const room = rect.left - 32;
      const width = Math.min(220, Math.max(0, room - 16));
      const fits = room >= 168;
      setCompact(!fits);

      const railWidth = fits ? width : 24;
      nav.style.setProperty('--toc-width', `${fits ? width : 220}px`);
      nav.style.left = `${Math.max(12, rect.left - railWidth - 24)}px`;

      // Only while the article is on screen.
      const vh = window.innerHeight;
      setHidden(rect.top > vh * 0.6 || rect.bottom < vh * 0.4);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    place();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [articleRef, sections.length]);

  if (sections.length < MIN_SECTIONS) return null;

  const current = headings.find((h) => h.id === active);

  return (
    <>
      <div className="toc-mobile">
        <button
          type="button"
          className="toc-mobile-toggle"
          aria-expanded={open}
          aria-controls="toc-mobile-list"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? '−' : '+'}</span>
          <span>{open ? 'Hide contents' : 'Contents'}</span>
          {!open && current && (
            <span className="toc-mobile-current">· {current.text}</span>
          )}
        </button>
        {open && (
          <nav aria-label="Table of contents" id="toc-mobile-list">
            <ul>
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'is-sub' : undefined}>
                  <a
                    href={`#${h.id}`}
                    aria-current={active === h.id ? 'location' : undefined}
                    className={active === h.id ? 'is-active' : undefined}
                    onClick={(e) => {
                      goTo(e, h.id);
                      setOpen(false);
                    }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <nav
        ref={navRef}
        aria-label="Table of contents"
        className={`toc-rail${compact ? ' is-compact' : ''}${
          hidden ? ' is-hidden' : ''
        }`}
      >
        <ul>
          {sections.map((section) => {
            const expanded =
              active === section.id ||
              section.children.some((c) => c.id === active);
            return (
              <li
                key={section.id}
                className={`toc-sec${expanded ? ' is-expanded' : ''}`}
              >
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? 'location' : undefined}
                  className={active === section.id ? 'is-active' : undefined}
                  onClick={(e) => goTo(e, section.id)}
                >
                  <span className="toc-dot" />
                  <span className="toc-label">{section.text}</span>
                </a>
                {section.children.length > 0 && (
                  <ul className="toc-sub">
                    {section.children.map((child) => (
                      <li key={child.id}>
                        <a
                          href={`#${child.id}`}
                          aria-current={
                            active === child.id ? 'location' : undefined
                          }
                          className={
                            active === child.id ? 'is-active' : undefined
                          }
                          onClick={(e) => goTo(e, child.id)}
                          tabIndex={expanded ? 0 : -1}
                        >
                          <span className="toc-dot" />
                          <span className="toc-label">{child.text}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
