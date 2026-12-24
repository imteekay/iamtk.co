import Link from 'next/link';
import { Fragment } from 'react';

import styled from '@emotion/styled';
import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { syllabiList, type SyllabusItemKind } from 'data/syllabi';
import { CopyLinkButton } from 'src/design-system';

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-5);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: 1.7;
`;

const JumpBar = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  font-size: var(--text-xs);
`;

const JumpLabel = styled.span`
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin-right: var(--space-1);
`;

const JumpLink = styled.a`
  color: var(--color-heading);
  text-decoration: none;
  border-bottom: 1px solid var(--color-link-underline);
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
    }
  }
`;

const JumpSep = styled.span`
  color: var(--color-border-strong);
`;

const TrackSection = styled.section`
  padding-top: var(--space-6);
  margin-top: var(--space-6);
  border-top: 1px solid var(--color-border);
  scroll-margin-top: calc(var(--navbar-height) + var(--space-4));

  &:first-of-type {
    padding-top: 0;
    margin-top: 0;
    border-top: none;
  }
`;

const EyebrowRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
`;

const Eyebrow = styled.span`
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const TrackHeading = styled.h2`
  margin: 0 0 var(--space-2);
  font-size: var(--text-lg);
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-heading);
`;

const Thesis = styled.p`
  margin: 0 0 var(--space-4);
  font-style: italic;
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-text-muted);
`;

const StepList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
`;

const StepItem = styled.li`
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding: var(--space-2) 8px;
  margin-left: -8px;
  margin-right: -8px;
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--color-surface);
    }
  }

  @media (max-width: 575px) {
    gap: var(--space-2);
  }
`;

const StepIndex = styled.span`
  flex: 0 0 auto;
  min-width: 24px;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const StepBody = styled.div`
  min-width: 0;
  flex: 1 1 auto;
`;

const StepHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
`;

const KindTag = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const StepWhy = styled.p`
  margin: 2px 0 0;
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-muted);
`;

const KIND_LABELS: Record<SyllabusItemKind, string> = {
  post: '[post]',
  paper: '[paper]',
  series: '[series]',
  note: '[note]',
  book: '[book]',
  commonplace: '[commonplace]',
  external: '[external]',
};

function isExternalHref(href: string, kind: SyllabusItemKind): boolean {
  return kind === 'external' || /^https?:\/\//.test(href);
}

const Page: NextPage = () => (
  <>
    <Head
      title="TK —— Reading Syllabi"
      description="Curated, ordered ML reading syllabi connecting from-scratch implementations, paper breakdowns, math series, notes, and books."
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink href="/library" label="Library" />
        <Title text="Reading Syllabi" />
        <Intro>
          Living, ordered study paths connecting paper readings, from-scratch
          implementations, series, lab notes, and books. Each track has a stable
          link so it can be bookmarked or shared directly.
        </Intro>

        <JumpBar aria-label="Jump to syllabus track" data-preview-off>
          <JumpLabel>tracks:</JumpLabel>
          {syllabiList.map((syllabus, idx) => (
            <Fragment key={syllabus.slug}>
              {idx > 0 ? <JumpSep aria-hidden="true">·</JumpSep> : null}
              <JumpLink href={`#${syllabus.slug}`}>
                {syllabus.part}: {syllabus.scope}
              </JumpLink>
            </Fragment>
          ))}
        </JumpBar>

        {syllabiList.map((syllabus) => (
          <TrackSection
            key={syllabus.slug}
            id={syllabus.slug}
            aria-labelledby={`syllabus-${syllabus.slug}`}
          >
            <EyebrowRow>
              <Eyebrow>
                {syllabus.part} · {syllabus.steps.length}{' '}
                {syllabus.steps.length === 1 ? 'item' : 'items'} · updated{' '}
                {syllabus.updated}
              </Eyebrow>
              <CopyLinkButton
                path={`/syllabi#${syllabus.slug}`}
                label="copy link"
                ariaLabel={`Copy link to ${syllabus.title}`}
              />
            </EyebrowRow>

            <TrackHeading id={`syllabus-${syllabus.slug}`}>
              {syllabus.title}
            </TrackHeading>
            <Thesis>{syllabus.thesis}</Thesis>

            <StepList>
              {syllabus.steps.map((step, index) => {
                const external = isExternalHref(step.href, step.kind);
                return (
                  <StepItem key={`${syllabus.slug}-${step.href}`}>
                    <StepIndex aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </StepIndex>
                    <StepBody>
                      <StepHeader>
                        {external ? (
                          <a
                            href={step.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {step.title} ↗
                          </a>
                        ) : (
                          <Link href={step.href}>{step.title}</Link>
                        )}
                        <KindTag>{KIND_LABELS[step.kind]}</KindTag>
                      </StepHeader>
                      <StepWhy>{step.why}</StepWhy>
                    </StepBody>
                  </StepItem>
                );
              })}
            </StepList>
          </TrackSection>
        ))}
      </div>
    </main>
  </>
);

export default Page;
