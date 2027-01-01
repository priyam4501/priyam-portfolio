/** Starfield and geodesic astrolabe, ported from Dev-Verse js/universe.js. */
const INK = "244, 242, 237";
const ACCENT = "255, 77, 28";
const WARM = "255, 130, 75";
const RING = "212, 168, 83";

type Point = { x: number; y: number; z: number };
type Star = Point & { pz: number; size: number; warm: boolean };

const NODES = [
  { label: "JAVA", angle: 0, radius: 1.55 },
  { label: "SPRING", angle: 1.25, radius: 1.55 },
  { label: "RAILS", angle: 2.5, radius: 1.85 },
  { label: "REACT", angle: 3.75, radius: 1.85 },
  { label: "PGSQL", angle: 5.0, radius: 1.55 },
];

function geometry() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });
  const edges: [number, number][] = [];
  vertices.forEach((a, i) =>
    vertices.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 1.15) edges.push([i, j]);
    }),
  );
  return { vertices, edges };
}

function rotate(p: Point, rx: number, ry: number): Point {
  const x = p.x * Math.cos(ry) - p.z * Math.sin(ry);
  const z = p.z * Math.cos(ry) + p.x * Math.sin(ry);
  return {
    x,
    y: p.y * Math.cos(rx) - z * Math.sin(rx),
    z: z * Math.cos(rx) + p.y * Math.sin(rx),
  };
}

export function startUniverse(
  canvas: HTMLCanvasElement,
  options: { isWarp: () => boolean; showCore: () => boolean },
): () => void {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ctx = context;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { vertices, edges } = geometry();
  const nodes = NODES.map((node) => ({ ...node }));
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let width = 0;
  let height = 0;
  let lastScrollY = window.scrollY;
  let scrollVel = 0;
  let rotY = 0;
  let rotX = 0.35;
  let frame = 0;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createStar = (randomZ: boolean): Star => {
    const spread = Math.max(width, height) * 1.15;
    return {
      x: (Math.random() - 0.5) * spread,
      y: (Math.random() - 0.5) * spread,
      z: randomZ ? Math.random() * 1400 + 50 : 1450,
      pz: 1450,
      size: Math.random() * 1.5 + 0.4,
      warm: Math.random() > 0.78,
    };
  };

  const dot = (x: number, y: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const line = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  resize();
  const stars = Array.from({ length: reduced ? 110 : 320 }, () => createStar(true));

  const render = () => {
    const scrollY = window.scrollY;
    ctx.clearRect(0, 0, width, height);

    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    scrollVel += (Math.min(Math.abs(scrollY - lastScrollY), 60) - scrollVel) * 0.14;
    lastScrollY = scrollY;

    const speed = reduced ? 0 : (options.isWarp() ? 14 : 1.1) + scrollVel * 0.55;
    const cx = width * 0.5 + mouse.x * -28;
    const cy = height * 0.5 + mouse.y * -20;
    const fov = 520;

    for (const s of stars) {
      s.pz = s.z;
      s.z -= speed;
      if (s.z <= 10) {
        Object.assign(s, createStar(false));
        s.pz = s.z;
      }
      const sx = cx + (s.x / s.z) * fov;
      const sy = cy + (s.y / s.z) * fov;
      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

      const alpha = Math.max(0, Math.min(1, 1 - s.z / 1450));
      const color = s.warm ? `rgba(${WARM}, ${alpha * 0.72})` : `rgba(${INK}, ${alpha * 0.65})`;
      if (speed > 3.5) {
        ctx.lineWidth = s.size * alpha * 1.1;
        line(cx + (s.x / s.pz) * fov, cy + (s.y / s.pz) * fov, sx, sy, color);
      } else {
        dot(sx, sy, s.size * (0.4 + alpha * 0.8), color);
      }
    }

    if (!options.showCore()) return;

    const fade = Math.max(0.08, 1 - scrollY / (height * 1.15));
    const wide = width > 960;
    const ox = wide ? width * 0.74 : width * 0.5;
    const oy = wide ? height * 0.44 : height * 0.28;
    const radius = Math.min(width, height) * (wide ? 0.17 : 0.14);

    if (!reduced) {
      rotY += 0.0032 + scrollVel * 0.0008;
      rotX = 0.35 + mouse.y * 0.28;
    }

    const projected = vertices.map((v) => {
      const r = rotate(v, rotX, rotY + mouse.x * 0.35);
      const scale = 3.2 / (3.2 - r.z);
      return { x: ox + r.x * radius * scale, y: oy + r.y * radius * scale, z: r.z };
    });

    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
      const a = projected[i];
      const b = projected[j];
      if (!a || !b) continue;
      const alpha = (0.12 + ((a.z + b.z) * 0.5 + 1) * 0.16) * fade;
      line(a.x, a.y, b.x, b.y, `rgba(${INK}, ${alpha})`);
    }
    for (const p of projected) {
      const alpha = (0.2 + (p.z + 1) * 0.35) * fade;
      dot(p.x, p.y, p.z > 0 ? 2.2 : 1.4, `rgba(${p.z > 0.35 ? ACCENT : INK}, ${alpha})`);
    }

    ctx.save();
    ctx.strokeStyle = `rgba(${RING}, ${0.14 * fade})`;
    ctx.beginPath();
    ctx.ellipse(ox, oy, radius * 1.55, radius * 0.52, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    for (const node of nodes) {
      if (!reduced) node.angle += 0.0045;
      const nx = Math.cos(node.angle) * radius * node.radius;
      const ny = Math.sin(node.angle) * radius * 0.52;
      const px = ox + (nx * Math.cos(-0.25) - ny * Math.sin(-0.25));
      const py = oy + (nx * Math.sin(-0.25) + ny * Math.cos(-0.25));
      dot(px, py, 2.5, `rgba(${ACCENT}, ${0.75 * fade})`);
      ctx.fillStyle = `rgba(${INK}, ${0.55 * fade})`;
      ctx.fillText(node.label, px, py - 9);
    }
    ctx.restore();
  };

  const onMouseMove = (e: MouseEvent) => {
    mouse.tx = (e.clientX / width - 0.5) * 2;
    mouse.ty = (e.clientY / height - 0.5) * 2;
  };
  const onResize = () => {
    resize();
    if (reduced) render();
  };
  const animate = () => {
    render();
    frame = requestAnimationFrame(animate);
  };

  window.addEventListener("resize", onResize);
  window.addEventListener("mousemove", onMouseMove, { passive: true });
  if (reduced) render();
  else animate();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMouseMove);
  };
}
