import dynamic from 'next/dynamic';
import { useCallback, useMemo, useState } from 'react';

import type { GetStaticProps, NextPage } from 'next';
import 'reactflow/dist/style.css';

import { Dialog } from 'Base/LinksGraph/Dialog';
import { Head } from 'Base/components/Head';
import { useReactFlowAttributionRemoval } from 'Base/hooks/useReactFlowAttributionRemoval';
import { buildStaticGraphData, type StaticGraphData } from 'src/lib/buildGraph';

const ReactFlow = dynamic(() => import('reactflow'), { ssr: false });

type PostPreview = {
  title?: string;
  content: string;
};

type Props = {
  graph: StaticGraphData;
};

const Page: NextPage<Props> = ({ graph }) => {
  const [open, setOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostPreview>({
    title: '',
    content: '',
  });

  const handleSelectNode = useCallback(async (nodeId: number) => {
    setOpen(true);
    const { posts } = await import('data/posts');
    const post = posts[nodeId];
    if (post) {
      setSelectedPost({ title: post.title, content: post.content });
    }
  }, []);

  const nodes = useMemo(
    () =>
      graph.nodes.map(({ id, text, position }) => ({
        id: id.toString(),
        data: {
          label: <div onClick={() => handleSelectNode(id)}>{text}</div>,
        },
        position,
      })),
    [graph.nodes, handleSelectNode],
  );

  const onClose = useCallback(() => setOpen(false), []);

  useReactFlowAttributionRemoval();

  return (
    <>
      <Head
        title="TK —— Links Graph"
        description="Learning & Improving with TK —— Links Graph"
        imageUrl="/logo.jpeg"
      />
      <main
        id="main"
        style={{
          height: 'calc(100dvh - var(--navbar-height))',
          minHeight: 400,
          touchAction: 'none',
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={graph.edges}
          defaultViewport={{ x: 0, y: 0, zoom: 0.5 }}
          fitView
        />
      </main>
      <Dialog
        open={open}
        onClose={onClose}
        title={selectedPost.title}
        content={selectedPost.content}
      />
    </>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: {
    graph: buildStaticGraphData(),
  },
});

export default Page;
