import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context';
import { PROJECTS, SKILLS, PROFILE } from '../data';
import { esc, reducedMotion } from '../hooks';

export default function Console() {
  const { consoleView: view, setConsoleView: setView } = useApp();
  return (
    <div className="console" id="console">
      <div className="c-head">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="c-title">{view === 'scope' ? 'logic-analyzer' : 'terminal'}</span>
        <div className="ctabs" role="tablist" aria-label="Console view">
          <button type="button" role="tab" aria-selected={view === 'scope'} onClick={() => setView('scope')}>Analyzer</button>
          <button type="button" role="tab" aria-selected={view === 'term'} onClick={() => setView('term')}>Terminal</button>
        </div>
      </div>
      {view === 'scope' ? <Analyzer /> : <Terminal />}
    </div>
  );
}

/* ---------------- logic analyzer ---------------- */

const MSG = "HELLO! I'M SUWASTHIGA. LET'S BUILD SOMETHING. ";
const BITS = [];
const FRAMES = [];
for (const ch of MSG) {
  BITS.push(1, 1);
  const s = BITS.length;
  BITS.push(0);
  const code = ch.charCodeAt(0);
  for (let k = 0; k < 8; k++) BITS.push((code >> k) & 1);
  BITS.push(1);
  FRAMES.push({ s, ch, code });
}
const frameAt = (i) => FRAMES.find((f) => i >= f.s && i < f.s + 10) || null;
const CH = ['CLK', 'UART TX', 'decode', 'SPI MOSI', 'PWM'];
const COLS = ['#7ae0c3', '#ffd166', null, '#b1adff', '#ff9a70'];

function Analyzer() {
  const box = useRef(null);
  const cv = useRef(null);
  const rd = useRef(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const scope = box.current;
    const canvas = cv.current;
    const ctx = canvas.getContext('2d');
    const reduce = reducedMotion();
    let W = 0, H = 0, dpr = 1, off = 0, last = 0, raf = 0, px = null, running = false;
    const bw = () => (W < 480 ? 11 : 14);
    const lx = () => (W < 480 ? 62 : 84);

    const val = (ch, pos) => {
      const b = bw();
      const i = Math.floor(pos / b);
      if (ch === 0) return Math.floor((pos * 2) / b) % 2;
      if (ch === 1) return BITS[((i % BITS.length) + BITS.length) % BITS.length];
      if (ch === 3) { const h = Math.imul(i ^ 0x9e37, 2654435761) >>> 0; return (h >>> 15) & 1; }
      const per = b * 6, cyc = Math.floor(pos / per), duty = 0.5 + 0.4 * Math.sin(cyc / 2.2);
      return (pos % per) / per < duty ? 1 : 0;
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const L = lx(), rh = H / CH.length, b = bw();
      ctx.fillStyle = '#0d0d12';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#ffffff0d';
      ctx.lineWidth = 1;
      for (let x = L - (off % (b * 4)); x < W; x += b * 4) {
        if (x < L) continue;
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
      }
      ctx.font = `600 ${W < 480 ? 10 : 12}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'middle';
      for (let r = 0; r < CH.length; r++) {
        const y0 = r * rh;
        ctx.fillStyle = '#8d8a9f';
        ctx.textAlign = 'left';
        ctx.fillText(CH[r], 10, y0 + rh / 2);
        ctx.strokeStyle = '#ffffff10';
        ctx.beginPath(); ctx.moveTo(0, y0 + rh + 0.5); ctx.lineTo(W, y0 + rh + 0.5); ctx.stroke();
        if (r === 2) {
          const n = BITS.length;
          const i0 = Math.floor(off / b) - 12, i1 = Math.floor((off + W) / b) + 1;
          for (const f of FRAMES) {
            for (let rep = Math.floor(i0 / n) * n; rep <= i1; rep += n) {
              const s = rep + f.s + 1, x = L + s * b - off, w = 8 * b;
              if (x + w < L || x > W) continue;
              const xx = Math.max(x, L);
              ctx.fillStyle = '#ffd16622'; ctx.strokeStyle = '#ffd16688';
              ctx.beginPath();
              if (ctx.roundRect) ctx.roundRect(xx, y0 + rh * 0.2, Math.max(0, x + w - xx), rh * 0.6, 6);
              else ctx.rect(xx, y0 + rh * 0.2, Math.max(0, x + w - xx), rh * 0.6);
              ctx.fill(); ctx.stroke();
              if (x + w / 2 > L) {
                ctx.fillStyle = '#ffd166'; ctx.textAlign = 'center';
                ctx.fillText(f.ch === ' ' ? '␣' : f.ch, x + w / 2, y0 + rh / 2);
              }
            }
          }
          continue;
        }
        ctx.strokeStyle = COLS[r]; ctx.lineWidth = 2; ctx.beginPath();
        const hi = y0 + rh * 0.25, lo = y0 + rh * 0.75;
        let pv = null;
        for (let x = L; x <= W; x++) {
          const v = val(r, x - L + off), y = v ? hi : lo;
          if (pv === null) ctx.moveTo(x, y);
          else if (v !== pv) { ctx.lineTo(x, pv ? hi : lo); ctx.lineTo(x, y); }
          else ctx.lineTo(x, y);
          pv = v;
        }
        ctx.stroke();
      }
      if (px !== null && px > L) {
        ctx.strokeStyle = '#ffffffcc'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(px + 0.5, 0); ctx.lineTo(px + 0.5, H); ctx.stroke(); ctx.setLineDash([]);
      }
    };

    const readout = () => {
      const L = lx();
      if (px === null || px <= L || !rd.current) return;
      const pos = px - L + off, i = Math.floor(pos / bw()), n = BITS.length;
      const f = frameAt(((i % n) + n) % n);
      rd.current.className = 'rd';
      rd.current.innerHTML =
        `CLK <b>${val(0, pos)}</b> TX <b>${val(1, pos)}</b> MOSI <b>${val(3, pos)}</b> PWM <b>${val(4, pos)}</b> ` +
        (f ? `byte <b>'${esc(f.ch)}' 0x${f.code.toString(16).toUpperCase()}</b>` : '<span class="hint">idle</span>');
    };

    const size = () => {
      const r = scope.getBoundingClientRect();
      W = r.width; H = r.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      draw();
    };
    const loop = (t) => {
      const dt = last ? Math.min(50, t - last) : 16;
      last = t;
      if (!pausedRef.current && !reduce) off += dt * 0.045;
      draw(); readout();
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const ro = new ResizeObserver(size);
    ro.observe(scope);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(scope);
    const setP = (e) => { const r = scope.getBoundingClientRect(); px = e.clientX - r.left; if (reduce) { draw(); readout(); } };
    const leave = (e) => { if (e.pointerType === 'mouse') px = null; };
    scope.addEventListener('pointermove', setP);
    scope.addEventListener('pointerdown', setP);
    scope.addEventListener('pointerleave', leave);
    return () => {
      stop(); ro.disconnect(); io.disconnect();
      scope.removeEventListener('pointermove', setP);
      scope.removeEventListener('pointerdown', setP);
      scope.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div>
      <div className="scope" ref={box} aria-label="Animated logic analyzer. Move or tap over the traces to read the signals and decode a hidden UART message.">
        <canvas ref={cv} />
      </div>
      <div className="readout">
        <span ref={rd} className="hint">Move or tap over the traces to probe them. The UART line spells a message.</span>
        {!reducedMotion() && (
          <button type="button" onClick={() => setPaused((p) => !p)}>{paused ? 'Run' : 'Pause'}</button>
        )}
      </div>
    </div>
  );
}

/* ---------------- terminal ---------------- */

const HELP = `<span class="y">Commands</span>
  <span class="k">about</span>      who I am
  <span class="k">projects</span>   what I've built
  <span class="k">open</span> <span class="d">&lt;n&gt;</span>     open project n
  <span class="k">skills</span>     my toolbox
  <span class="k">experience</span> where I've worked
  <span class="k">awards</span>     recognition
  <span class="k">contact</span>    how to reach me
  <span class="k">analyzer</span>   back to the logic analyzer
  <span class="k">clear</span>      clear the screen`;

function Terminal() {
  const { openProject, setConsoleView } = useApp();
  const [lines, setLines] = useState([{ h: 'Welcome! Type <span class="k">help</span> or tap a command below.' }]);
  const [val, setVal] = useState('');
  const hist = useRef([]);
  const hi = useRef(-1);
  const out = useRef(null);
  const input = useRef(null);

  useEffect(() => { if (out.current) out.current.scrollTop = out.current.scrollHeight; }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    hist.current.unshift(cmd);
    hi.current = -1;
    const [c, arg] = cmd.toLowerCase().split(/\s+/);
    if (c === 'clear') { setLines([]); return; }
    let h;
    switch (c) {
      case 'help': h = HELP; break;
      case 'about':
        h = `${PROFILE.full}\nFinal-year Computer Engineering student, University of Moratuwa.\nI like problems that cross the hardware/software line.`; break;
      case 'projects':
        h = PROJECTS.map((p, i) => `<span class="k">${i + 1}</span>  ${esc(p.t)}`).join('\n') + '\n<span class="d">Type "open 3" to see one.</span>'; break;
      case 'open': {
        const n = parseInt(arg, 10);
        if (n >= 1 && n <= PROJECTS.length) {
          h = `Opening ${esc(PROJECTS[n - 1].t)}...`;
          setTimeout(() => openProject(PROJECTS[n - 1].id), 250);
        } else h = `<span class="d">Usage: open 1 to ${PROJECTS.length}</span>`;
        break;
      }
      case 'skills': h = SKILLS.map((s) => `<span class="y">${esc(s.g)}</span>: ${s.items.map(esc).join(', ')}`).join('\n'); break;
      case 'experience':
        h = '<span class="y">Software Engineer Intern</span>, Fetchseed (Pvt) Ltd\nDec 2025 to May 2026. Hyperledger Fabric, Hyperledger FireFly, React, REST APIs.'; break;
      case 'awards': h = 'First Runner-Up, HackElite 1.0 (2024)\nMost Popular Idea, SpiritX (2025)\nDocker Fundamentals, Alison'; break;
      case 'contact':
        h = `email    <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>\nlinkedin <a href="${PROFILE.linkedin}">suwasthiga-nagendramoorthy</a>\ngithub   <a href="${PROFILE.github}">github.com/suwasthi</a>`; break;
      case 'analyzer': h = 'Switching to the logic analyzer...'; setTimeout(() => setConsoleView('scope'), 300); break;
      case 'ls': h = 'about  projects  skills  experience  awards  contact'; break;
      case 'whoami': h = 'a visitor with good taste in portfolios'; break;
      case 'sudo': h = 'Nice try. Permission denied.'; break;
      default: h = `<span class="d">command not found: </span>${esc(c)}<span class="d">. Type help.</span>`;
    }
    setLines((ls) => [...ls, { cmd }, { h }]);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowUp' && hist.current.length) {
      hi.current = Math.min(hi.current + 1, hist.current.length - 1);
      setVal(hist.current[hi.current]); e.preventDefault();
    }
    if (e.key === 'ArrowDown') {
      hi.current = Math.max(hi.current - 1, -1);
      setVal(hi.current < 0 ? '' : hist.current[hi.current]); e.preventDefault();
    }
  };

  return (
    <div className="term">
      <div className="t-out" ref={out} aria-live="polite">
        {lines.map((l, i) =>
          l.cmd !== undefined
            ? <div key={i}><span className="p">suwasthi@mora:~$</span> {l.cmd}</div>
            : <div key={i} dangerouslySetInnerHTML={{ __html: l.h }} />,
        )}
      </div>
      <div className="t-chips">
        {['help', 'about', 'projects', 'skills', 'contact', 'analyzer'].map((c) => (
          <button key={c} type="button" onClick={() => run(c)}>{c}</button>
        ))}
      </div>
      <form className="t-in" autoComplete="off" onSubmit={(e) => { e.preventDefault(); run(val); setVal(''); }}>
        <label htmlFor="tIn">suwasthi@mora:~$</label>
        <input
          id="tIn" ref={input} type="text" spellCheck="false" autoCapitalize="off" aria-label="Type a command"
          value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={onKey}
        />
      </form>
    </div>
  );
}
