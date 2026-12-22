import {
  FC,
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { createPortal } from 'react-dom';

import {
  computeRightRailGeometry,
  computeSidenotePositions,
  RightRailGeometry,
} from './layout';

type SidenotesProps = {
  articleRef: RefObject<HTMLElement>;
};

type SidenoteEntry = {
  id: string;
  label: string;
  html: string;
  refEl: HTMLAnchorElement;
};

const NOTE_GAP_PX = 12;

function extractFootnoteHtml(li: HTMLElement): string {
  const clone = li.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll('a[data-footnote-backref], .data-footnote-backref')
    .forEach((backref) => backref.remove());

  const children = Array.from(clone.children);
  if (children.length === 1 && children[0].tagName === 'P') {
    return children[0].innerHTML.trim();
  }
  return clone.innerHTML.trim();
}

function createInlineSlot(refEl: HTMLAnchorElement): HTMLDivElement | null {
  const listItem = refEl.closest('li');
  if (listItem) {
    const slot = document.createElement('div');
    slot.className = 'sidenote-inline-slot';
    listItem.appendChild(slot);
    return slot;
  }

  const block = refEl.closest('p, blockquote, pre, figure, h2, h3, h4');
  if (block && block.parentNode) {
    const slot = document.createElement('div');
    slot.className = 'sidenote-inline-slot';
    block.parentNode.insertBefore(slot, block.nextSibling);
    return slot;
  }

  return null;
}

/**
 * Tufte / sirupsen-style sidenotes engine powered by standard GFM footnotes
 * (`[^1]` via remark-gfm).
 *
 * - Wide desktop: positions notes in the right margin beside `article.post`
 *   with deterministic collision avoidance and bidirectional hover/focus highlight.
 * - Narrow viewports / wide reader setting / print: keeps semantic bottom
 *   footnotes visible and lets tapping a superscript toggle an inline note card.
 */
export const Sidenotes: FC<SidenotesProps> = ({ articleRef }) => {
  const [notes, setNotes] = useState<SidenoteEntry[]>([]);
  const [geometry, setGeometry] = useState<RightRailGeometry>({ fits: false });
  const [positions, setPositions] = useState<Record<string, number>>({});
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openInlineId, setOpenInlineId] = useState<string | null>(null);
  const [inlineSlot, setInlineSlot] = useState<HTMLDivElement | null>(null);

  const isPrintRef = useRef(false);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Discover standard remark-gfm footnotes inside the rendered article.
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return undefined;

    const refLinks = Array.from(
      article.querySelectorAll<HTMLAnchorElement>('a[data-footnote-ref]'),
    );
    if (refLinks.length === 0) {
      setNotes([]);
      return undefined;
    }

    const discovered: SidenoteEntry[] = [];
    const seen = new Set<string>();

    for (const refEl of refLinks) {
      const href = refEl.getAttribute('href') || '';
      if (!href.startsWith('#')) continue;
      const id = href.slice(1);
      if (!id || seen.has(id)) continue;

      let li: HTMLElement | null = null;
      try {
        li = article.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      } catch {
        li = null;
      }
      if (!li) continue;

      seen.add(id);
      refEl.setAttribute('data-preview-off', 'true');
      discovered.push({
        id,
        label: (refEl.textContent || `${discovered.length + 1}`).trim(),
        html: extractFootnoteHtml(li),
        refEl,
      });
    }

    setNotes(discovered);

    return () => {
      for (const entry of discovered) {
        entry.refEl.removeAttribute('data-preview-off');
        entry.refEl.removeAttribute('aria-expanded');
        entry.refEl.classList.remove('is-active');
      }
      article.classList.remove('has-sidenotes-rail');
    };
  }, [articleRef]);

  // Measure article geometry and de-collide sidenote Y positions.
  const measure = useCallback(() => {
    const article = articleRef.current;
    if (!article || notes.length === 0) {
      setGeometry({ fits: false });
      return;
    }

    const articleRect = article.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const nextGeom = computeRightRailGeometry(articleRect, viewportWidth, {
      isPrint: isPrintRef.current,
    });

    setGeometry((prev) => {
      if (!nextGeom.fits && !prev.fits) return prev;
      if (
        nextGeom.fits &&
        prev.fits &&
        nextGeom.leftOffset === prev.leftOffset &&
        nextGeom.width === prev.width
      ) {
        return prev;
      }
      return nextGeom;
    });

    if (!nextGeom.fits) {
      article.classList.remove('has-sidenotes-rail');
      return;
    }

    article.classList.add('has-sidenotes-rail');

    const measures = notes.map((note) => {
      const refRect = note.refEl.getBoundingClientRect();
      const cardEl = cardRefs.current[note.id];
      return {
        id: note.id,
        anchorTop: refRect.top - articleRect.top - 2,
        height: cardEl ? cardEl.offsetHeight : 44,
      };
    });

    const nextPositions = computeSidenotePositions(measures, NOTE_GAP_PX);
    setPositions((prev) => {
      const keys = Object.keys(nextPositions);
      if (
        keys.length === Object.keys(prev).length &&
        keys.every((k) => prev[k] === nextPositions[k])
      ) {
        return prev;
      }
      return nextPositions;
    });
  }, [articleRef, notes]);

  // Observe layout changes: resize, Settings width changes, fonts, images, print.
  useLayoutEffect(() => {
    const article = articleRef.current;
    if (!article || notes.length === 0) return undefined;

    let frame = 0;
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
      }
    };

    const onBeforePrint = () => {
      isPrintRef.current = true;
      measure();
    };
    const onAfterPrint = () => {
      isPrintRef.current = false;
      schedule();
    };

    measure();
    // Second pass after cards paint at their computed width so wrapped heights settle.
    const settleFrame = requestAnimationFrame(measure);

    window.addEventListener('resize', schedule);
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);

    const observer = new ResizeObserver(schedule);
    observer.observe(article);

    const images = Array.from(article.querySelectorAll('img'));
    images.forEach((img) => {
      if (!img.complete) img.addEventListener('load', schedule);
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(settleFrame);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
      observer.disconnect();
      images.forEach((img) => img.removeEventListener('load', schedule));
    };
  }, [articleRef, notes, measure]);

  // Re-measure heights right after geometry toggles on or changes width.
  useLayoutEffect(() => {
    if (!geometry.fits || notes.length === 0) return undefined;
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [geometry, notes.length, measure]);

  // Close inline disclosure when switching into desktop rail mode.
  useEffect(() => {
    if (geometry.fits) {
      setOpenInlineId(null);
    }
  }, [geometry.fits]);

  // Wire hover, focus, and click handlers on superscript references.
  useEffect(() => {
    if (notes.length === 0) return undefined;

    const cleanups = notes.map((note) => {
      const { refEl, id } = note;
      const onEnter = () => {
        if (geometry.fits) setActiveId(id);
      };
      const onLeave = () => {
        if (geometry.fits) {
          setActiveId((prev) => (prev === id ? null : prev));
        }
      };
      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        if (geometry.fits) {
          setActiveId(id);
          const cardEl = cardRefs.current[id];
          cardEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          setOpenInlineId((prev) => (prev === id ? null : id));
        }
      };

      refEl.addEventListener('mouseenter', onEnter);
      refEl.addEventListener('mouseleave', onLeave);
      refEl.addEventListener('focus', onEnter);
      refEl.addEventListener('blur', onLeave);
      refEl.addEventListener('click', onClick);

      return () => {
        refEl.removeEventListener('mouseenter', onEnter);
        refEl.removeEventListener('mouseleave', onLeave);
        refEl.removeEventListener('focus', onEnter);
        refEl.removeEventListener('blur', onLeave);
        refEl.removeEventListener('click', onClick);
      };
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [notes, geometry.fits]);

  // Reflect active / expanded state back onto superscript links.
  useEffect(() => {
    for (const note of notes) {
      const isHighlighted = geometry.fits
        ? activeId === note.id
        : openInlineId === note.id;
      note.refEl.classList.toggle('is-active', isHighlighted);

      if (geometry.fits) {
        note.refEl.removeAttribute('aria-expanded');
      } else {
        note.refEl.setAttribute(
          'aria-expanded',
          openInlineId === note.id ? 'true' : 'false',
        );
      }
    }
  }, [notes, activeId, openInlineId, geometry.fits]);

  // Manage DOM slot for mobile/narrow inline disclosure portal.
  useEffect(() => {
    if (geometry.fits || !openInlineId) {
      setInlineSlot(null);
      return undefined;
    }

    const activeNote = notes.find((n) => n.id === openInlineId);
    if (!activeNote) {
      setInlineSlot(null);
      return undefined;
    }

    const slot = createInlineSlot(activeNote.refEl);
    setInlineSlot(slot);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenInlineId(null);
        activeNote.refEl.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      slot?.remove();
      setInlineSlot(null);
    };
  }, [geometry.fits, openInlineId, notes]);

  if (notes.length === 0) return null;

  const openInlineNote = !geometry.fits
    ? notes.find((n) => n.id === openInlineId) ?? null
    : null;

  return (
    <>
      {geometry.fits && (
        <aside
          className="sidenotes-rail"
          aria-label="Sidenotes"
          style={{
            left: `${geometry.leftOffset}px`,
            width: `${geometry.width}px`,
          }}
        >
          {notes.map((note) => {
            const top = positions[note.id];
            const isActive = activeId === note.id;
            return (
              <div
                key={note.id}
                ref={(el) => {
                  cardRefs.current[note.id] = el;
                }}
                className={`sidenote-card${isActive ? ' is-active' : ''}`}
                data-sidenote-for={note.id}
                style={{
                  top: top !== undefined ? `${top}px` : undefined,
                  visibility: top !== undefined ? 'visible' : 'hidden',
                }}
                onMouseEnter={() => setActiveId(note.id)}
                onMouseLeave={() =>
                  setActiveId((prev) => (prev === note.id ? null : prev))
                }
                onFocus={() => setActiveId(note.id)}
                onBlur={() =>
                  setActiveId((prev) => (prev === note.id ? null : prev))
                }
              >
                <span className="sidenote-num" aria-hidden="true">
                  {note.label}.
                </span>
                <span
                  className="sidenote-body"
                  dangerouslySetInnerHTML={{ __html: note.html }}
                />
              </div>
            );
          })}
        </aside>
      )}

      {inlineSlot &&
        openInlineNote &&
        createPortal(
          <aside
            className="sidenote-inline"
            role="note"
            aria-label={`Sidenote ${openInlineNote.label}`}
          >
            <div className="sidenote-inline-header">
              <span className="sidenote-num">{openInlineNote.label}.</span>
              <button
                type="button"
                className="sidenote-inline-close"
                aria-label="Close sidenote"
                onClick={() => {
                  setOpenInlineId(null);
                  openInlineNote.refEl.focus();
                }}
              >
                ×
              </button>
            </div>
            <div
              className="sidenote-body"
              dangerouslySetInnerHTML={{ __html: openInlineNote.html }}
            />
          </aside>,
          inlineSlot,
        )}
    </>
  );
};
