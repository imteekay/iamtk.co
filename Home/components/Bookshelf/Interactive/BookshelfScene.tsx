import { useEffect, useRef } from 'react';

import { createBookshelfScene } from './createBookshelfScene';
import type { Book } from 'data/bookshelf/sampleBooks';

type Props = {
  books: Book[];
  selected: number | null;
  onSelect: (index: number | null) => void;
  onHighlight: (index: number | null) => void;
  onStatus: (status: 'ready' | 'unavailable') => void;
};

export default function BookshelfScene({
  books,
  selected,
  onSelect,
  onHighlight,
  onStatus,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof createBookshelfScene> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      sceneRef.current = createBookshelfScene(
        canvas,
        books,
        onSelect,
        onHighlight,
      );
    } catch {
      onStatus('unavailable');
      return;
    }

    const dispose = () => {
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
    const contextLost = () => {
      dispose();
      onStatus('unavailable');
    };
    canvas.addEventListener('webglcontextlost', contextLost);
    onStatus('ready');

    return () => {
      canvas.removeEventListener('webglcontextlost', contextLost);
      dispose();
    };
  }, [books, onHighlight, onSelect, onStatus]);

  useEffect(() => {
    sceneRef.current?.select(selected);
  }, [books, selected]);

  return (
    <canvas
      ref={canvasRef}
      tabIndex={0}
      aria-label="3D bookshelf"
      aria-describedby="bookshelf-controls"
    />
  );
}
