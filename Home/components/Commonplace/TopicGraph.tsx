import { useRouter } from 'next/router';
import { useMemo, useState } from 'react';

import styled from '@emotion/styled';
import ReactFlow, { Edge, Handle, Node, NodeProps, Position } from 'reactflow';
import 'reactflow/dist/style.css';

import { TopicDot } from './TopicPill';
import { useReactFlowAttributionRemoval } from 'Base/hooks/useReactFlowAttributionRemoval';
import type { Connection, TopicSummary } from 'src/lib/commonplace';

type Props = {
  topics: TopicSummary[];
  connections: Connection[];
};

type TopicNodeData = {
  name: string;
  color: string;
  resourceCount: number;
  highlighted: boolean;
  dimmed: boolean;
};

const GraphShell = styled.div`
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  overflow: hidden;
`;

const CanvasFrame = styled.div`
  height: min(540px, 68vh);
  min-height: 360px;
  width: 100%;

  .react-flow__node {
    cursor: pointer;
  }
`;

const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border-top: 1px solid var(--color-border);
  background: var(--color-bg);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

const NodePill = styled.div<{
  active: boolean;
  highlighted: boolean;
  dimmed: boolean;
}>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: ${({ highlighted }) =>
    highlighted ? 'var(--color-surface-hover)' : 'var(--color-bg)'};
  border: 1px ${({ active }) => (active ? 'solid' : 'dashed')}
    ${({ highlighted, active }) =>
      highlighted
        ? 'var(--color-accent)'
        : active
        ? 'var(--color-border-strong)'
        : 'var(--color-border)'};
  color: ${({ active }) =>
    active ? 'var(--color-heading)' : 'var(--color-text-muted)'};
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: 1.2;
  white-space: nowrap;
  opacity: ${({ dimmed, active }) => (dimmed ? 0.35 : active ? 1 : 0.72)};
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    opacity var(--duration-fast) var(--ease-out);
`;

const NodeCount = styled.span`
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const hiddenHandleStyle = {
  opacity: 0,
  width: 1,
  height: 1,
  minWidth: 0,
  minHeight: 0,
  border: 0,
  pointerEvents: 'none' as const,
};

const TopicNode = ({ data }: NodeProps<TopicNodeData>) => {
  const active = data.resourceCount > 0;
  return (
    <>
      <Handle type="target" position={Position.Top} style={hiddenHandleStyle} />
      <NodePill
        active={active}
        highlighted={data.highlighted}
        dimmed={data.dimmed}
      >
        <TopicDot color={data.color} muted={!active} aria-hidden="true" />
        <span>{data.name}</span>
        {active ? <NodeCount>{data.resourceCount}</NodeCount> : null}
      </NodePill>
      <Handle
        type="source"
        position={Position.Bottom}
        style={hiddenHandleStyle}
      />
    </>
  );
};

const nodeTypes = { topicNode: TopicNode };

const RADIUS_X = 340;
const RADIUS_Y = 230;

export const TopicGraph = ({ topics, connections }: Props) => {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  useReactFlowAttributionRemoval();

  const connectedToHovered = useMemo(() => {
    if (!hoveredId) return null;
    const neighbors = new Set<string>([hoveredId]);
    for (const c of connections) {
      if (c.source === hoveredId) neighbors.add(c.target);
      if (c.target === hoveredId) neighbors.add(c.source);
    }
    return neighbors;
  }, [hoveredId, connections]);

  const { nodes, edges } = useMemo(() => {
    const nodes: Node<TopicNodeData>[] = topics.map((topic, index) => {
      const angle = (index / topics.length) * Math.PI * 2 - Math.PI / 2;
      const isHighlighted = hoveredId === topic.slug;
      const isDimmed = Boolean(
        connectedToHovered && !connectedToHovered.has(topic.slug),
      );

      return {
        id: topic.slug,
        type: 'topicNode',
        position: {
          x: Math.cos(angle) * RADIUS_X,
          y: Math.sin(angle) * RADIUS_Y,
        },
        data: {
          name: topic.name,
          color: topic.color,
          resourceCount: topic.resourceCount,
          highlighted: isHighlighted,
          dimmed: isDimmed,
        },
        draggable: true,
      };
    });

    const edges: Edge[] = connections.map((c) => {
      const touchesHovered =
        hoveredId !== null &&
        (c.source === hoveredId || c.target === hoveredId);
      return {
        id: `${c.source}-${c.target}`,
        source: c.source,
        target: c.target,
        style: {
          stroke: touchesHovered
            ? 'var(--color-accent)'
            : 'var(--color-border-strong)',
          strokeWidth: 1 + Math.min(c.weight, 4) * 0.65,
          opacity: hoveredId ? (touchesHovered ? 0.9 : 0.18) : 0.65,
        },
      };
    });

    return { nodes, edges };
  }, [topics, connections, hoveredId, connectedToHovered]);

  return (
    <GraphShell>
      <CanvasFrame>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.22 }}
          nodesConnectable={false}
          preventScrolling={false}
          panOnDrag={false}
          onNodeMouseEnter={(_, node) => setHoveredId(node.id)}
          onNodeMouseLeave={() => setHoveredId(null)}
          onNodeClick={(_, node) => router.push(`/commonplace/${node.id}`)}
        />
      </CanvasFrame>
      <Legend>
        <span>
          solid node = explored · dashed = unexplored · edge = shared resources
        </span>
        <span>click any topic to open</span>
      </Legend>
    </GraphShell>
  );
};
