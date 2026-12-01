import { useEffect, useRef, useState } from 'react';
import { FiBookOpen, FiBriefcase, FiUsers, FiAward, FiStar, FiExternalLink } from 'react-icons/fi';
import { JOURNEY } from '../data';
import { useInView } from '../hooks';
import Reveal from './Reveal.jsx';

const TYPES = {
  all: ['Everything', FiStar],
  edu: ['Education', FiBookOpen],
  work: ['Work', FiBriefcase],
  lead: ['Leadership', FiUsers],
  award: ['Awards', FiAward],
};

export default function Journey() {
  const [filter, setFilter] = useState('all');
  const items = JOURNEY.filter((j) => filter === 'all' || j.type === filter);
  const list = useRef(null);
  const fill = useRef(null);
  const [reached, setReached] = useState(0);
  const [picked, setPicked] = useState(false);

  const choose = (k) => {
    setFilter(k);
    setPicked(true);
    const el = list.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const bar = document.querySelector('.jbar');
      const offset = 64 + (bar ? bar.offsetHeight : 0) + 16;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const on = () => {
      const el = list.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.62;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      let n = 0;
      el.querySelectorAll('.jitem').forEach((it) => {
        if (it.getBoundingClientRect().top + 30 < mid) n += 1;
      });
      setReached(n);
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    on();
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [filter]);

  const seen = Math.min(reached, items.length);
  const current = items[Math.max(0, seen - 1)];

  return (
    <section className="band journey" id="journey">
      <div className="wrap">
        <Reveal>
          <h2>My Journey</h2>
          <p className="lead">From a school in Jaffna to university in Moratuwa and into industry. Scroll down to follow the path.</p>
        </Reveal>

        <div className="jbar">
          <div className="jfilter" role="group" aria-label="Show in the journey">
            {Object.entries(TYPES).map(([k, [label, Icon]]) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => choose(k)}>
                <Icon aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <div className="jnow" aria-live="polite">
            <span className="jnow-k">Now at</span>
            <span className="jnow-v">{seen && current ? current.date : 'the start'}</span>
            <span className="jmeter" aria-hidden="true">
              <i style={{ width: `${items.length ? (seen / items.length) * 100 : 0}%` }} />
            </span>
            <span className="jnow-n">{seen} of {items.length}</span>
          </div>
        </div>

        <div className="jlist" ref={list}>
          <div className="jrail" aria-hidden="true"><div className="jfill" ref={fill} /></div>
          {items.map((j, i) => <JItem key={j.title + j.date} j={j} i={i} side={i % 2 ? 'r' : 'l'} on={i < seen} show={picked} />)}
        </div>
      </div>
    </section>
  );
}

function JItem({ j, i, side, on, show }) {
  const [ref, inView] = useInView(0.25);
  const [label, Icon] = TYPES[j.type];
  return (
    <div ref={ref} style={show ? { '--jd': `${Math.min(i, 6) * 50}ms` } : undefined}
      className={`jitem ${side}${inView || show ? ' in' : ''}${on ? ' on' : ''}${j.now ? ' now' : ''}`}>
      <div className="jnode" aria-hidden="true"><Icon /></div>
      <article className={`jcard t-${j.type}`}>
        <div className="jtop">
          <span className="jtype">{label}</span>
          <span className="jdate">{j.date}</span>
        </div>
        <h3>{j.title}</h3>
        <div className="jorg">
          {j.url ? <a href={j.url} target="_blank" rel="noreferrer">{j.org} <FiExternalLink aria-hidden="true" /></a> : j.org}
        </div>
        {j.text && <p>{j.text}</p>}
        {j.tags && <div className="jtags">{j.tags.map((t) => <span key={t}>{t}</span>)}</div>}
        {j.now && <div className="jhere"><i />Where I am now</div>}
      </article>
    </div>
  );
}
