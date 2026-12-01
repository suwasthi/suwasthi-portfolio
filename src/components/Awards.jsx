import { FiAward, FiStar, FiCheckCircle } from 'react-icons/fi';
import { useApp } from '../context';
import { useTilt } from '../hooks';
import Reveal from './Reveal.jsx';

const AWARDS = [
  { icon: FiAward, rank: 'First Runner-Up', title: 'HackElite 1.0', text: 'IEEE WIE Student Branch Affinity Group, University of Moratuwa, October 2024.' },
  { icon: FiStar, rank: 'Most Popular Idea', title: 'SpiritX 2025', text: 'For SportsHive, in the final round among the top 10 teams.', project: 'sportshive' },
  { icon: FiCheckCircle, rank: 'Certification', title: 'Docker Fundamentals', text: 'Issued by Alison.', href: 'https://alison.com/verify/e9a85552d0' },
];

export default function Awards() {
  return (
    <section className="band" id="awards">
      <div className="wrap">
        <Reveal>
          <h2>Recognition</h2>
          <p className="lead">Awards and certifications along the way.</p>
        </Reveal>
        <div className="aw-grid">
          {AWARDS.map((a, i) => <AwardCard key={a.title} a={a} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function AwardCard({ a, i }) {
  const { openProject } = useApp();
  const ref = useTilt(8);
  const Icon = a.icon;
  return (
    <Reveal delay={i * 90}>
      <div className="awc tilt" ref={ref}>
        <span className="glare" aria-hidden="true" />
        <span className="aw-ico"><Icon /></span>
        <div className="rk">{a.rank}</div>
        <h3>{a.title}</h3>
        <p>{a.text}</p>
        {a.project && <button type="button" className="aw-link" onClick={() => openProject(a.project)}>See SportsHive</button>}
        {a.href && <a className="aw-link" href={a.href}>Verify certificate</a>}
      </div>
    </Reveal>
  );
}
