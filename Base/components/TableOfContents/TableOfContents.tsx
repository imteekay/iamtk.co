import { FC, MouseEvent, RefObject, useEffect, useRef, useState } from 'react';

import { groupHeadings, useActiveHeading, useHeadings } from './useHeadings';

type Props = { articleRef: RefObject<HTMLElement> };

const MIN_SECTIONS = 3;
const DESKTOP_QUERY = '(min-width: 992px)';

let cancelScroll: (() => void) | null = null;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Eased scroll to a heading, at any distance. The target is re-read every frame
 * so images loading above it can't make the scroll land short, and any wheel,
 * touch or key input hands control back to the reader.
 */
const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  event.preventDefault();
  cancelScroll?.();

  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const targetY = () =>
    Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  window.history.replaceState(null, '', `#${id}`);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startY = window.scrollY;
  const distance = Math.abs(targetY() - startY);
  if (reduce || distance < 2) {
    window.scrollTo(0, targetY());
    return;
  }

  const duration = Math.min(1100, Math.max(450, 350 + distance * 0.25));
  const start = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    ['wheel', 'touchstart', 'keydown'].forEach((type) =>
      window.removeEventListener(type, stop),
    );
    cancelScroll = null;
  };
  ['wheel', 'touchstart', 'keydown'].forEach((type) =>
    window.addEventListener(type, stop, { passive: true }),
  );
  cancelScroll = stop;

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const y = startY + (targetY() - startY) * easeInOutCubic(t);
    window.scrollTo(0, y);
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
};

/**
 * Desktop: a fixed rail far to the left of the article. Closed it is only
 * dots; scrolling reveals the active section's label and its h3 subitems, and
 * hovering/focusing the rail opens every label. Mobile: a "Contents" disclosure above the
 * article that also names the section being read.
 */
export const TableOfContents: FC<Props> = ({ articleRef }) => {
  const headings = useHeadings(articleRef);
  const sections = groupHeadings(headings);
  const active = useActiveHeading(headings.map((h) => h.id));
  const navRef = useRef<HTMLElement>(null);

  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [scrolling, setScrolling] = useState(false);

  // Open the whole rail while the reader scrolls, close it shortly after.
  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      if (window.scrollY < 40) {
        setScrolling(false);
        return;
      }
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 1600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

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
      // Dots sit well away from the text; labels grow into the gap between.
      const GAP = 56;
      const DOTS = 20;
      const left = Math.max(
        16,
        Math.min(rect.left - GAP - 260, rect.left * 0.3),
      );
      const labelWidth = Math.max(0, rect.left - GAP - left - DOTS - 8);
      nav.style.left = `${left}px`;
      nav.style.setProperty(
        '--toc-label-width',
        `${Math.min(240, labelWidth)}px`,
      );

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
      <div className="toc-mobile" data-preview-off>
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
        data-preview-off
        className={`toc-rail${hidden ? ' is-hidden' : ''}${
          scrolling ? ' is-open' : ''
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
