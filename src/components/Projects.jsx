import { useMemo, useState } from 'react';
import { FiSearch, FiX, FiNavigation, FiCamera, FiShield, FiBell, FiActivity, FiPieChart, FiCpu, FiAward, FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS, QUICK } from '../data';
import { useApp } from '../context';
import { useTilt } from '../hooks';
import Reveal from './Reveal.jsx';

export const ICONS = { nav: FiNavigation, eye: FiCamera, shield: FiShield, bell: FiBell, activity: FiActivity, pie: FiPieChart, cpu: FiCpu };

const matches = (p, q) => {
  if (!q) return true;
  const hay = [p.t, p.s, ...p.st, ...p.b].join(' ').toLowerCase();
  return hay.includes(q.toLowerCase());
};

export default function Projects() {
  const { openProject } = useApp();
  const [q, setQ] = useState('');
  const list = useMemo(() => PROJECTS.filter((p) => matches(p, q.trim())), [q]);

  return (
    <section className="band alt" id="projects">
      <div className="wrap">
        <Reveal>
          <h2>Things I've built</h2>
          <p className="lead">Search by name or technology, or tap a project to open it.</p>
        </Reveal>
        <div className="tools">
          <div className="search">
            <FiSearch aria-hidden="true" />
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Try ESP32, React or FPGA" aria-label="Search projects"
            />
            {q && <button className="clr" type="button" aria-label="Clear search" onClick={() => setQ('')}><FiX /></button>}
          </div>
          <div className="quick" role="group" aria-label="Quick searches">
            {QUICK.map((t) => {
              const on = q.trim().toLowerCase() === t.toLowerCase();
              return (
                <button key={t} type="button" className="qchip" aria-pressed={on} onClick={() => setQ(on ? '' : t)}>{t}</button>
              );
            })}
          </div>
        </div>
        <div className="pgrid">
          {list.length ? (
            list.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onOpen={() => openProject(p.id)} />)
          ) : (
            <div className="empty">
              <p>Nothing matches “{q}” yet.</p>
              <button className="qchip" type="button" onClick={() => setQ('')}>Show all projects</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i, onOpen }) {
  const ref = useTilt(7);
  const Icon = ICONS[p.icon];
  return (
    <Reveal delay={(i % 3) * 80} className="pc-wrap">
      <button ref={ref} type="button" className="pc tilt" onClick={onOpen}>
        <span className="glare" aria-hidden="true" />
        <span className="pc-top">
          <span className="pico"><Icon /></span>
          <span className="dt">{p.d}</span>
        </span>
        <h3>{p.t}</h3>
        {p.a && <span className="aw"><FiAward aria-hidden="true" /> {p.a}</span>}
        <p>{p.s}</p>
        <span className="st">
          {p.st.slice(0, 4).map((x) => <span key={x}>{x}</span>)}
          {p.st.length > 4 && <span>+{p.st.length - 4}</span>}
        </span>
        <span className="more">View details <FiArrowUpRight aria-hidden="true" /></span>
      </button>
    </Reveal>
  );
}
