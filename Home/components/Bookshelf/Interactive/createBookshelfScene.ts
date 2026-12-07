import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Raycaster,
  Scene,
  Vector2,
  WebGLRenderer,
} from 'three';

import { bookArtwork } from './bookArtwork';
import type { Book } from 'data/bookshelf/sampleBooks';

const viewHeight = 3.9;
const summaryBreakpoint = 560;
const spineFacing = Math.PI / 2;
const cameraSlope = 0.19;
const frontOfShelf = 0.86;
const gap = 0.045;
const { clamp, lerp, smoothstep } = MathUtils;

export function createBookshelfScene(
  canvas: HTMLCanvasElement,
  books: Book[],
  onSelect: (index: number | null) => void,
  onHighlight: (index: number | null) => void,
) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
  scene.add(new AmbientLight(0xfff5e6, 1.45));
  const light = new DirectionalLight(0xfff3db, 2.3);
  light.position.set(-4, 8, 6);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, {
    left: -6,
    right: 6,
    top: 5,
    bottom: -5,
    far: 24,
  });
  light.shadow.normalBias = 0.025;
  light.shadow.camera.updateProjectionMatrix();
  scene.add(light);

  const geometries: BoxGeometry[] = [];
  const materials: MeshStandardMaterial[] = [];
  const hits: Mesh[] = [];

  const material = (color: string) => {
    const result = new MeshStandardMaterial({ color, roughness: 0.88 });
    materials.push(result);
    return result;
  };
  const surface = (book: Book, face: Parameters<typeof bookArtwork>[1]) => {
    const result = material('#ffffff');
    result.map = bookArtwork(book, face);
    result.map.anisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy(),
      4,
    );
    return result;
  };
  const box = (
    parent: Group | Scene,
    dimensions: [number, number, number],
    position: [number, number, number],
    faces: MeshStandardMaterial | MeshStandardMaterial[],
    index?: number,
  ) => {
    const geometry = new BoxGeometry(...dimensions);
    geometries.push(geometry);
    const mesh = new Mesh(geometry, faces);
    mesh.position.set(...position);
    mesh.castShadow = index !== undefined;
    mesh.receiveShadow = true;
    if (index !== undefined) {
      mesh.userData.bookIndex = index;
      hits.push(mesh);
    }
    parent.add(mesh);
    return mesh;
  };

  const shelfWidth = books.reduce(
    (total, b) => total + b.thickness + gap,
    -gap,
  );
  const wood = material('#76513a');
  const edge = material('#482f23');
  box(scene, [shelfWidth + 0.48, 0.12, 1.84], [0, -0.07, 0], wood);
  box(scene, [shelfWidth + 0.48, 0.095, 0.13], [0, -0.157, 0.855], edge);

  let nextX = -shelfWidth / 2;
  const volumes = books.map((book, index) => {
    const { height, thickness } = book;
    const width = height * 0.64;
    const board = 0.035;
    const x = nextX + thickness / 2;
    const z = frontOfShelf - width / 2;
    nextX += thickness + gap;

    const group = new Group();
    group.position.set(x, height / 2, z);
    group.rotation.y = spineFacing;
    scene.add(group);

    const binding = material(book.binding);
    const paper = surface(book, 'pages');
    const front = surface(book, 'cover');
    const back = surface(book, 'back');
    const spine = surface(book, 'spine');
    box(
      group,
      [width - 0.1, height - 0.075, thickness - board * 2],
      [0, 0, 0],
      paper,
      index,
    );
    box(
      group,
      [width, height, board],
      [0, 0, (thickness - board) / 2],
      [binding, binding, binding, binding, front, binding],
      index,
    );
    box(
      group,
      [width, height, board],
      [0, 0, -(thickness - board) / 2],
      [binding, binding, binding, binding, binding, back],
      index,
    );
    box(
      group,
      [board, height, thickness],
      [-(width - board) / 2, 0, 0],
      [binding, spine, binding, binding, binding, binding],
      index,
    );

    return {
      group,
      x,
      z,
      height,
      progress: 0,
      nudge: 0,
      turn: 0,
      targetTurn: 0,
    };
  });

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ray = new Raycaster();
  const pointer = new Vector2();
  let selected: number | null = null;
  let hovering: number | null = null;
  let keyboardIndex = 0;
  let pan = 0;
  let targetPan = 0;
  let panLimit = 0;
  let viewWidth = 0;
  let selectionX = 0;
  let frame: number | null = null;
  let lastFrame = 0;
  let drag: {
    id: number;
    x: number;
    y: number;
    pan: number;
    turn: number;
    moved: boolean;
  } | null = null;

  const approach = (value: number, target: number, step: number) =>
    Math.abs(target - value) <= step || motion.matches
      ? target
      : value + Math.sign(target - value) * step;

  function draw(now: number) {
    frame = null;
    const dt = lastFrame
      ? clamp((now - lastFrame) / 1000, 0.001, 0.034)
      : 1 / 60;
    lastFrame = now;
    pan = approach(pan, targetPan, dt * 10);
    camera.position.set(pan, 1.23 + 12 * cameraSlope, 12);
    camera.lookAt(pan, 1.23, 0);

    let animating = pan !== targetPan;
    volumes.forEach((volume, index) => {
      const { group, x, z, height } = volume;
      const active = selected === index;
      const goal = active ? 1 : 0;
      const hover = selected === null && hovering === index ? 1 : 0;
      volume.progress = approach(volume.progress, goal, dt * 1.9);
      volume.nudge = approach(volume.nudge, hover, dt * 5);
      volume.turn = approach(volume.turn, volume.targetTurn, dt * 9);

      // Pull the spine straight out first, then turn the cover toward the reader.
      // Reversing the same path slides the book neatly back between its neighbors.
      const pull = smoothstep(volume.progress, 0, 0.48);
      const present = smoothstep(volume.progress, 0.42, 1);
      const forward = lerp(z + 1.78 * pull, 3.05, present);
      group.position.set(
        lerp(x, pan + selectionX, present),
        lerp(height / 2 + 0.09 * pull, 1.23 + forward * cameraSlope, present),
        forward + volume.nudge * 0.23 * (1 - pull),
      );
      group.rotation.y = lerp(spineFacing, -0.12 + volume.turn, present);
      group.rotation.x = lerp(0, -0.11, present);
      group.scale.setScalar(lerp(1, 1.12, present));
      animating ||=
        volume.progress !== goal ||
        volume.nudge !== hover ||
        volume.turn !== volume.targetTurn;
    });

    renderer.render(scene, camera);
    if (animating) requestDraw();
    else lastFrame = 0;
  }

  function requestDraw() {
    if (frame === null) frame = requestAnimationFrame(draw);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    viewWidth = (width / height) * viewHeight;
    panLimit = Math.max(0, (shelfWidth + 0.64 - viewWidth) / 2);
    targetPan = clamp(targetPan, -panLimit, panLimit);
    selectionX = width >= summaryBreakpoint ? -viewWidth * 0.22 : 0;
    camera.left = -viewWidth / 2;
    camera.right = viewWidth / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestDraw();
  }

  function pick(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2,
    );
    ray.setFromCamera(pointer, camera);
    return (
      (ray.intersectObjects(hits)[0]?.object.userData.bookIndex as
        | number
        | undefined) ?? null
    );
  }

  function highlight(index: number | null, keyboard = false) {
    hovering = index;
    canvas.dataset.cursor = index === null ? (panLimit ? 'pan' : '') : 'book';
    if (index !== null) keyboardIndex = index;
    onHighlight(keyboard ? index : null);
    requestDraw();
  }

  function reveal(index: number) {
    const { x } = volumes[index];
    if (Math.abs(x - targetPan) > viewWidth / 2 - 0.42) {
      targetPan = clamp(x, -panLimit, panLimit);
    }
  }

  function select(index: number | null) {
    if (selected === index) return;
    if (selected !== null) {
      const old = volumes[selected];
      old.turn = Math.atan2(Math.sin(old.turn), Math.cos(old.turn));
      old.targetTurn = 0;
    }
    selected = index;
    if (index !== null) {
      highlight(null);
      keyboardIndex = index;
    } else {
      reveal(keyboardIndex);
    }
    requestDraw();
  }

  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      pan: targetPan,
      turn: selected === null ? 0 : volumes[selected].targetTurn,
      moved: false,
    };
    canvas.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent) {
    if (!event.isPrimary) return;
    if (!drag) {
      if (event.pointerType === 'mouse') highlight(pick(event));
      return;
    }
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    if (selected !== null) volumes[selected].targetTurn = drag.turn + dx / 74;
    else
      targetPan = clamp(
        drag.pan - (dx / canvas.clientWidth) * viewWidth,
        -panLimit,
        panLimit,
      );
    canvas.dataset.cursor = 'drag';
    requestDraw();
  }

  function endDrag(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const { moved } = drag;
    drag = null;
    if (event.type === 'pointerup' && !moved) {
      const index = pick(event);
      onSelect(index === selected ? null : index);
    }
    highlight(null);
  }

  function leave() {
    if (!drag) highlight(null);
  }

  function wheel(event: WheelEvent) {
    if (
      selected !== null ||
      !panLimit ||
      Math.abs(event.deltaX) <= Math.abs(event.deltaY)
    )
      return;
    event.preventDefault();
    targetPan = clamp(
      targetPan + (event.deltaX / canvas.clientWidth) * viewWidth,
      -panLimit,
      panLimit,
    );
    requestDraw();
  }

  function keys(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = clamp(
        keyboardIndex + (event.key === 'ArrowLeft' ? -1 : 1),
        0,
        books.length - 1,
      );
      if (selected === null) {
        reveal(next);
        highlight(next, true);
      } else {
        onSelect(next);
      }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(selected === null ? keyboardIndex : null);
    }
  }

  function focus() {
    if (selected === null && canvas.matches(':focus-visible')) {
      reveal(keyboardIndex);
      highlight(keyboardIndex, true);
    }
  }

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('lostpointercapture', endDrag);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('wheel', wheel, { passive: false });
  canvas.addEventListener('keydown', keys);
  canvas.addEventListener('focus', focus);
  canvas.addEventListener('blur', leave);
  motion.addEventListener('change', requestDraw);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    select,
    dispose() {
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', requestDraw);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('lostpointercapture', endDrag);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('wheel', wheel);
      canvas.removeEventListener('keydown', keys);
      canvas.removeEventListener('focus', focus);
      canvas.removeEventListener('blur', leave);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      light.shadow.dispose();
      renderer.dispose();
    },
  };
}
