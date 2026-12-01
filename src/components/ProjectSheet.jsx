import { useEffect, useRef } from 'react';
import { FiX, FiChevronLeft, FiChevronRight, FiGithub, FiAward } from 'react-icons/fi';
import { PROJECTS } from '../data';
import { ICONS } from './Projects.jsx';

export default function ProjectSheet({ id, onClose, onNav }) {
  const dlg = useRef(null);
  const body = useRef(null);
  const sx = useRef(null);
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const p = idx >= 0 ? PROJECTS[idx] : null;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    if (body.current) body.current.scrollTop = 0;
  }, [p]);

  const step = (dir) => onNav(PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length].id);
  const Icon = p ? ICONS[p.icon] : null;

  return (
    <dialog
      ref={dlg}
      className="sheet"
      aria-labelledby="shTitle"
      onClose={onClose}
      onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (sx.current === null) return;
        const dx = e.changedTouches[0].clientX - sx.current;
        if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
        sx.current = null;
      }}
    >
      {p && (
        <div className="sh-in" key={p.id}>
          <div className="sh-top">
            <span className="pico big"><Icon /></span>
            <button className="sh-x" type="button" aria-label="Close" onClick={() => dlg.current.close()}><FiX /></button>
          </div>
          <div className="sh-body" ref={body}>
            <h3 id="shTitle">{p.t}</h3>
            <div className="meta">
              <span>{p.d}</span>
              <span>{p.r}</span>
              {p.a && <span className="aw"><FiAward aria-hidden="true" /> {p.a}</span>}
            </div>
            <p className="sum">{p.s}</p>
            <ul>{p.b.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="st">{p.st.map((x) => <span key={x}>{x}</span>)}</div>
            {p.l.length > 0 && (
              <div className="sh-links">
                {p.l.map(([n, u]) => <a key={u} href={u}><FiGithub aria-hidden="true" /> {n}</a>)}
              </div>
            )}
          </div>
          <div className="sh-foot">
            <button type="button" onClick={() => step(-1)}><FiChevronLeft aria-hidden="true" /> Previous</button>
            <span className="sh-count">{idx + 1} / {PROJECTS.length}</span>
            <button type="button" onClick={() => step(1)}>Next <FiChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </dialog>
  );
}
