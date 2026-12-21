import { createGraph } from '@imtk/md-links-graph';

import { posts } from 'data/markdown-posts';

export type StaticGraphNode = {
  id: number;
  text: string;
  position: { x: number; y: number };
};

export type StaticGraphEdge = {
  id: string;
  source: string;
  target: string;
  animated: boolean;
};

export type StaticGraphData = {
  nodes: StaticGraphNode[];
  edges: StaticGraphEdge[];
};

const excludedPages = [
  '',
  '/',
  '/writings',
  '/support',
  '/rss.xml',
  undefined,
  null,
];

function isValidLink(url: string) {
  return (
    !url.startsWith('https') &&
    !url.startsWith('http') &&
    !url.startsWith('www') &&
    !excludedPages.includes(url)
  );
}

/** Deterministic PRNG so SSG builds produce stable node coordinates. */
function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Computes link-graph nodes and edges at build time (inside getStaticProps)
 * so markdown-posts.js (~876 KB) and @imtk/md-links-graph stay off the client.
 */
export function buildStaticGraphData(): StaticGraphData {
  const graph = createGraph(posts, isValidLink);
  const rand = mulberry32(42);
  const positionCache: Array<{ x: number; y: number }> = [];

  const hasPosition = (x: number, y: number) =>
    positionCache.some(
      (position) =>
        Math.abs(x - position.x) < 250 || Math.abs(y - position.y) < 250,
    );

  const buildPosition = () => {
    let x = Math.round(rand() * 3500 + 30);
    let y = Math.round(rand() * 3000 + 30);
    let counter = 0;

    while (hasPosition(x, y) && counter < 25) {
      x = Math.round(rand() * 3500 + 30);
      y = Math.round(rand() * 3000 + 30);
      counter += 1;
    }

    positionCache.push({ x, y });
    return { x, y };
  };

  const nodes: StaticGraphNode[] = graph.nodes.map(({ text, id }) => ({
    id,
    text,
    position: buildPosition(),
  }));

  const edges: StaticGraphEdge[] = graph.edges.map(({ source, target }) => ({
    id: `${source}-${target}`,
    source,
    target,
    animated: true,
  }));

  return { nodes, edges };
}
