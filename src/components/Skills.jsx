import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SKILLS } from '../data';
import { reducedMotion } from '../hooks';
import Reveal from './Reveal.jsx';

const ALL = SKILLS.flatMap((g, gi) => g.items.map((name) => ({ name, gi, c: g.c })));
const PAD = 14;
const GAP = 10;

export default function Skills() {
  const board = useRef(null);
  const els = useRef([]);
  const sim = useRef({ items: [], W: 0, H: 0, raf: 0, tidy: true, drag: null });
  const [height, setHeight] = useState(360);
  const [focus, setFocus] = useState(null);

  // Work out the tidy layout: chips flow in rows, grouped by category.
  const layout = () => {
    const s = sim.current;
    const W = board.current.clientWidth;
    s.W = W;
    let x = PAD, y = PAD, rowH = 0;
    s.items.forEach((it) => {
      if (x + it.w > W - PAD && x > PAD) { x = PAD; y += rowH + GAP; rowH = 0; }
      it.tx = x; it.ty = y;
      x += it.w + GAP;
      rowH = Math.max(rowH, it.h);
    });
    const tidyH = y + rowH + PAD;
    const H = Math.max(tidyH + (W < 600 ? 140 : 110), 320);
    s.H = H;
    setHeight(H);
  };

  const apply = () => {
    sim.current.items.forEach((it, i) => {
      const el = els.current[i];
      if (el) el.style.transform = `translate3d(${it.x}px, ${it.y}px, 0) rotate(${it.rot}deg)`;
    });
  };

  const tick = () => {
    const s = sim.current;
    const { items, W, H, drag } = s;
    let moving = false;
    for (const it of items) {
      if (drag && drag.it === it) continue;
      if (s.tidy) {
        it.vx = (it.tx - it.x) * 0.16;
        it.vy = (it.ty - it.y) * 0.16;
        it.rot *= 0.85;
      } else {
        it.vx *= 0.95;
        it.vy *= 0.95;
        it.rot += (it.vx * 0.3 - it.rot) * 0.08;
      }
      it.x += it.vx;
      it.y += it.vy;
      if (it.x < 0) { it.x = 0; it.vx = Math.abs(it.vx) * 0.7; }
      if (it.y < 0) { it.y = 0; it.vy = Math.abs(it.vy) * 0.7; }
      if (it.x + it.w > W) { it.x = W - it.w; it.vx = -Math.abs(it.vx) * 0.7; }
      if (it.y + it.h > H) { it.y = H - it.h; it.vy = -Math.abs(it.vy) * 0.7; }
      if (Math.abs(it.vx) > 0.05 || Math.abs(it.vy) > 0.05 || Math.abs(it.rot) > 0.05) moving = true;
    }
    // Chips push each other apart when they overlap (not while tidying).
    if (!s.tidy) {
      for (let a = 0; a < items.length; a++) {
        for (let b = a + 1; b < items.length; b++) {
          const A = items[a], B = items[b];
          const ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
          const oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
          if (ox <= 0 || oy <= 0) continue;
          const aFixed = drag && drag.it === A, bFixed = drag && drag.it === B;
          const ka = aFixed ? 0 : bFixed ? 1 : 0.5, kb = bFixed ? 0 : aFixed ? 1 : 0.5;
          if (ox < oy) {
            const dir = A.x + A.w / 2 < B.x + B.w / 2 ? -1 : 1;
            A.x += dir * ox * ka; B.x -= dir * ox * kb;
            const t = A.vx; A.vx = B.vx * 0.8; B.vx = t * 0.8;
          } else {
            const dir = A.y + A.h / 2 < B.y + B.h / 2 ? -1 : 1;
            A.y += dir * oy * ka; B.y -= dir * oy * kb;
            const t = A.vy; A.vy = B.vy * 0.8; B.vy = t * 0.8;
          }
          moving = true;
        }
      }
      for (const it of items) {
        it.x = Math.min(Math.max(0, it.x), W - it.w);
        it.y = Math.min(Math.max(0, it.y), H - it.h);
      }
    }
    apply();
    if (moving || drag) s.raf = requestAnimationFrame(tick);
    else s.raf = 0;
  };

  const wake = () => {
    const s = sim.current;
    if (reducedMotion()) {
      if (s.tidy) s.items.forEach((it) => { it.x = it.tx; it.y = it.ty; it.rot = 0; });
      apply();
      return;
    }
    if (!s.raf) s.raf = requestAnimationFrame(tick);
  };

  const measure = () => {
    const s = sim.current;
    s.items = ALL.map((d, i) => {
      const el = els.current[i];
      const old = s.items[i];
      return { ...d, w: el.offsetWidth, h: el.offsetHeight, x: old ? old.x : 0, y: old ? old.y : 0, vx: 0, vy: 0, rot: old ? old.rot : 0, tx: 0, ty: 0 };
    });
    layout();
  };

  useLayoutEffect(() => {
    measure();
    const s = sim.current;
    s.items.forEach((it) => { it.x = it.tx; it.y = it.ty; });
    apply();
    const ro = new ResizeObserver(() => { measure(); wake(); });
    ro.observe(board.current);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); wake(); });
    return () => { ro.disconnect(); cancelAnimationFrame(sim.current.raf); sim.current.raf = 0; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep chips inside the board when its height changes.
  useEffect(() => { wake(); }, [height]); // eslint-disable-line react-hooks/exhaustive-deps

  const onDown = (i) => (e) => {
    const s = sim.current;
    const it = s.items[i];
    const r = board.current.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    s.tidy = false;
    s.drag = { it, ox: e.clientX - r.left - it.x, oy: e.clientY - r.top - it.y, lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0 };
    els.current[i].classList.add('grab');
    wake();
  };
  const onMove = (e) => {
    const s = sim.current;
    const d = s.drag;
    if (!d) return;
    const r = board.current.getBoundingClientRect();
    const now = performance.now();
    const dt = Math.max(1, now - d.lt);
    d.vx = d.vx * 0.5 + ((e.clientX - d.lx) / dt) * 16 * 0.5;
    d.vy = d.vy * 0.5 + ((e.clientY - d.ly) / dt) * 16 * 0.5;
    d.lx = e.clientX; d.ly = e.clientY; d.lt = now;
    d.it.x = Math.min(Math.max(0, e.clientX - r.left - d.ox), s.W - d.it.w);
    d.it.y = Math.min(Math.max(0, e.clientY - r.top - d.oy), s.H - d.it.h);
    d.it.rot = Math.max(-12, Math.min(12, d.vx * 0.8));
  };
  const onUp = (i) => () => {
    const s = sim.current;
    const d = s.drag;
    if (!d) return;
    d.it.vx = Math.max(-40, Math.min(40, d.vx));
    d.it.vy = Math.max(-40, Math.min(40, d.vy));
    s.drag = null;
    els.current[i].classList.remove('grab');
    wake();
  };

  return (
    <section className="band alt" id="skills">
      <div className="wrap">
        <Reveal>
          <h2>My toolbox</h2>
          <p className="lead">Grab any skill and drag or throw it around. Tap a category to highlight it.</p>
        </Reveal>
        <div className="sk-bar">
          <div className="legend" role="group" aria-label="Highlight a category">
            {SKILLS.map((g, gi) => (
              <button
                key={g.g} type="button" aria-pressed={focus === gi}
                style={{ '--c': g.c }} onClick={() => setFocus(focus === gi ? null : gi)}
              >
                <i />{g.g}
              </button>
            ))}
          </div>
        </div>
        <div className="board" ref={board} style={{ height }} onPointerMove={onMove}>
          {ALL.map((s, i) => (
            <span
              key={s.name}
              ref={(el) => { els.current[i] = el; }}
              className={'sk-chip' + (focus !== null && focus !== s.gi ? ' dim' : '') + (focus === s.gi ? ' hot' : '')}
              style={{ '--c': s.c }}
              onPointerDown={onDown(i)}
              onPointerUp={onUp(i)}
              onPointerCancel={onUp(i)}
            >
              <i aria-hidden="true" />{s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
