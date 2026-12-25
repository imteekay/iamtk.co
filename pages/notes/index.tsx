import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import {
  EntryList,
  EntryRow,
  MATURITY_STATUSES,
  StatusBadge,
  type MaturityStatus,
} from 'src/design-system';
import { getAllNotes, type NoteKind, type NoteSummary } from 'src/lib/notes';

const NOTE_KINDS: { id: NoteKind; label: string }[] = [
  { id: 'note', label: 'note' },
  { id: 'lab-log', label: 'lab log' },
  { id: 'derivation', label: 'derivation' },
  { id: 'reproduction', label: 'reproduction' },
];

type StatusFilter = 'all' | MaturityStatus;
type KindFilter = 'all' | NoteKind;

type PageProps = {
  notes: NoteSummary[];
};

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-4);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: 1.7;
`;

const Legend = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
`;

const LegendRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
`;

const FilterPill = styled.button<{ active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: 32px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid
    ${({ active }) => (active ? 'var(--color-accent)' : 'var(--color-border)')};
  background: ${({ active }) =>
    active ? 'var(--color-surface-hover)' : 'transparent'};
  color: ${({ active }) =>
    active ? 'var(--color-heading)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: var(--text-xs);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-text);
      border-color: ${({ active }) =>
        active ? 'var(--color-accent)' : 'var(--color-border-strong)'};
    }
  }

  &:active {
    transform: scale(0.97);
  }
`;

const PillCount = styled.span`
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const BadgeCluster = styled.span`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
`;

const KindLabel = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const EmptyState = styled.p`
  margin: var(--space-5) 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const VALID_STATUSES = new Set<StatusFilter>([
  'all',
  'seedling',
  'growing',
  'evergreen',
]);

const VALID_KINDS = new Set<KindFilter>([
  'all',
  ...NOTE_KINDS.map((item) => item.id),
]);

const KIND_LABELS: Record<NoteKind, string> = {
  note: 'note',
  'lab-log': 'lab log',
  derivation: 'derivation',
  reproduction: 'reproduction',
};

const Page: NextPage<PageProps> = ({ notes }) => {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('all');
  const [selectedKind, setSelectedKind] = useState<KindFilter>('all');

  useEffect(() => {
    if (!router.isReady) return;
    const rawStatus = Array.isArray(router.query.status)
      ? router.query.status[0]
      : router.query.status;
    if (rawStatus && VALID_STATUSES.has(rawStatus as StatusFilter)) {
      setSelectedStatus(rawStatus as StatusFilter);
    } else if (!rawStatus) {
      setSelectedStatus('all');
    }

    const rawKind = Array.isArray(router.query.kind)
      ? router.query.kind[0]
      : router.query.kind;
    if (rawKind && VALID_KINDS.has(rawKind as KindFilter)) {
      setSelectedKind(rawKind as KindFilter);
    } else if (!rawKind) {
      setSelectedKind('all');
    }
  }, [router.isReady, router.query.status, router.query.kind]);

  const statusCounts = useMemo(() => {
    const tally: Record<StatusFilter, number> = {
      all: notes.length,
      seedling: 0,
      growing: 0,
      evergreen: 0,
    };
    for (const note of notes) {
      if (note.status) tally[note.status] += 1;
    }
    return tally;
  }, [notes]);

  const kindCounts = useMemo(() => {
    const tally: Record<KindFilter, number> = {
      all: notes.length,
      note: 0,
      'lab-log': 0,
      derivation: 0,
      reproduction: 0,
    };
    for (const note of notes) {
      tally[note.kind] += 1;
    }
    return tally;
  }, [notes]);

  const distinctKinds = useMemo(
    () => NOTE_KINDS.filter((item) => kindCounts[item.id] > 0),
    [kindCounts],
  );

  const visibleNotes = useMemo(
    () =>
      notes.filter((note) => {
        if (selectedStatus !== 'all' && note.status !== selectedStatus) {
          return false;
        }
        if (selectedKind !== 'all' && note.kind !== selectedKind) {
          return false;
        }
        return true;
      }),
    [notes, selectedStatus, selectedKind],
  );

  const syncQuery = (nextStatus: StatusFilter, nextKind: KindFilter) => {
    const nextQuery: Record<string, string> = {};
    if (nextStatus !== 'all') nextQuery.status = nextStatus;
    if (nextKind !== 'all') nextQuery.kind = nextKind;
    router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
      shallow: true,
    });
  };

  const handleSelectStatus = (nextStatus: StatusFilter) => {
    setSelectedStatus(nextStatus);
    syncQuery(nextStatus, selectedKind);
  };

  const handleSelectKind = (nextKind: KindFilter) => {
    setSelectedKind(nextKind);
    syncQuery(selectedStatus, nextKind);
  };

  return (
    <>
      <Head
        title="TK —— Notes & Lab Notebook"
        description="Machine learning research notebook: experiments and what I learned from them, tracked by maturity."
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className="content">
          <BackLink href="/writings" label="Writings" />
          <Title text="Notes & Lab Notebook" />
          <Intro>
            An open notebook for my machine learning research: experiments and
            what I learn from them — published early and revised in public as
            understanding deepens.
          </Intro>

          <Legend aria-label="Maturity status legend">
            {MATURITY_STATUSES.map((item) => (
              <LegendRow key={item.id}>
                <StatusBadge status={item.id} />
                <span>{item.description}</span>
              </LegendRow>
            ))}
          </Legend>

          <Controls>
            <FilterBar
              role="group"
              aria-label="Filter notes by maturity status"
            >
              <FilterPill
                type="button"
                active={selectedStatus === 'all'}
                aria-pressed={selectedStatus === 'all'}
                onClick={() => handleSelectStatus('all')}
              >
                <span>all</span>
                <PillCount>{statusCounts.all}</PillCount>
              </FilterPill>
              {MATURITY_STATUSES.map((item) => {
                const active = selectedStatus === item.id;
                return (
                  <FilterPill
                    key={item.id}
                    type="button"
                    active={active}
                    aria-pressed={active}
                    onClick={() => handleSelectStatus(item.id)}
                  >
                    <span>{item.label}</span>
                    <PillCount>{statusCounts[item.id]}</PillCount>
                  </FilterPill>
                );
              })}
            </FilterBar>

            {distinctKinds.length > 1 ? (
              <FilterBar role="group" aria-label="Filter notes by kind">
                <FilterPill
                  type="button"
                  active={selectedKind === 'all'}
                  aria-pressed={selectedKind === 'all'}
                  onClick={() => handleSelectKind('all')}
                >
                  <span>all kinds</span>
                  <PillCount>{kindCounts.all}</PillCount>
                </FilterPill>
                {distinctKinds.map((item) => {
                  const active = selectedKind === item.id;
                  return (
                    <FilterPill
                      key={item.id}
                      type="button"
                      active={active}
                      aria-pressed={active}
                      onClick={() => handleSelectKind(item.id)}
                    >
                      <span>{item.label}</span>
                      <PillCount>{kindCounts[item.id]}</PillCount>
                    </FilterPill>
                  );
                })}
              </FilterBar>
            ) : null}
          </Controls>

          {visibleNotes.length === 0 ? (
            <EmptyState>
              {notes.length === 0
                ? 'No research notes published yet.'
                : 'No notes match this filter.'}
            </EmptyState>
          ) : (
            <EntryList>
              {visibleNotes.map((note) => {
                const badgeNode =
                  note.status || note.kind !== 'note' ? (
                    <BadgeCluster>
                      {note.status ? (
                        <StatusBadge status={note.status} />
                      ) : null}
                      {note.kind !== 'note' ? (
                        <KindLabel>[{KIND_LABELS[note.kind]}]</KindLabel>
                      ) : null}
                    </BadgeCluster>
                  ) : undefined;

                const metaDescription = note.updated
                  ? `${note.description} · updated ${note.updated}`
                  : note.description;

                return (
                  <EntryRow
                    key={note.slug}
                    datetime={note.date}
                    href={note.href}
                    title={note.title}
                    description={metaDescription || undefined}
                    badge={badgeNode}
                  />
                );
              })}
            </EntryList>
          )}
        </div>
      </main>
    </>
  );
};

export const getStaticProps: GetStaticProps<PageProps> = async () => ({
  props: {
    notes: getAllNotes(),
  },
});

export default Page;
