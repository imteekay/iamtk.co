import { CanvasTexture, SRGBColorSpace } from 'three';

import type { Book } from 'data/bookshelf/sampleBooks';

type Surface = 'cover' | 'back' | 'spine' | 'pages';

export function bookArtwork(book: Book, surface: Surface) {
  const isSpine = surface === 'spine';
  const isPaper = surface === 'pages';
  const canvas = document.createElement('canvas');
  const w = (canvas.width = isSpine ? 128 : 384);
  const h = (canvas.height = 512);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Book artwork requires a 2D canvas');

  ctx.fillStyle = isPaper ? '#e5d7b8' : book.binding;
  ctx.fillRect(0, 0, w, h);

  if (isPaper) {
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = y % 9 === 0 ? '#bcb093' : '#f5ead1';
      ctx.fillRect(0, y, w, 1);
    }
  } else {
    // A repeatable, low-contrast cloth weave.
    for (let y = 0; y < h; y += 2) {
      ctx.fillStyle = y % 6 === 0 ? '#00000017' : '#ffffff0d';
      ctx.fillRect(0, y, w, 1);
    }
    for (let x = 0; x < w; x += 3) {
      ctx.fillStyle = x % 9 === 0 ? '#00000014' : '#ffffff0b';
      ctx.fillRect(x, 0, 1, h);
    }
    ctx.strokeStyle = ctx.fillStyle = book.ink;
    ctx.textAlign = 'center';
    ctx.lineWidth = 2;

    if (isSpine) {
      ctx.strokeRect(12, 14, w - 24, h - 28);
      ctx.fillRect(12, 34, w - 24, 3);
      ctx.fillRect(12, h - 37, w - 24, 3);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(Math.PI / 2);
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 43px Georgia, serif';
      ctx.fillText(book.title, 0, 0, h - 110);
      ctx.restore();
    } else {
      ctx.strokeRect(20, 20, w - 40, h - 40);
      ctx.lineWidth = 1;
      ctx.strokeRect(26, 26, w - 52, h - 52);

      const motifY = surface === 'cover' ? h * 0.65 : h * 0.5;
      for (let i = 1; i <= 5; i++) {
        const r = 13 * i;
        ctx.beginPath();
        if (book.motif === 'rings') {
          ctx.ellipse(w / 2, motifY, r, r * 0.62, i * 0.25, 0, 2 * Math.PI);
        } else if (book.motif === 'diamonds') {
          ctx.moveTo(w / 2, motifY - r);
          ctx.lineTo(w / 2 + r, motifY);
          ctx.lineTo(w / 2, motifY + r);
          ctx.lineTo(w / 2 - r, motifY);
          ctx.closePath();
        } else {
          ctx.moveTo(w / 2 - r, motifY + i * 8);
          ctx.lineTo(w / 2, motifY - r);
          ctx.lineTo(w / 2 + r, motifY + i * 8);
        }
        ctx.stroke();
      }

      if (surface === 'cover') {
        ctx.font = 'bold 40px Georgia, serif';
        const lines: string[] = [];
        book.title.split(' ').forEach((word) => {
          const last = lines[lines.length - 1];
          if (last && ctx.measureText(`${last} ${word}`).width < w - 80) {
            lines[lines.length - 1] = `${last} ${word}`;
          } else {
            lines.push(word);
          }
        });
        lines.forEach((line, i) => {
          ctx.fillText(
            line,
            w / 2,
            176 + (i - (lines.length - 1) / 2) * 46,
            w - 80,
          );
        });
        ctx.font = '24px Georgia, serif';
        ctx.fillText(book.author, w / 2, h - 61, w - 74);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
