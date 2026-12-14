import { useEffect, useRef, useState } from 'react';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { useApp } from '../context';

export const SECTIONS = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
  ['awards', 'Awards'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const { setPaletteOpen } = useApp();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const prog = useRef(null);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1);
      if (prog.current) prog.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen(true); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      io.disconnect();
    };
  }, [setPaletteOpen]);

  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="logo" href="#home" aria-label="Back to top">
            <span className="brand-initials" aria-hidden="true">SN<span className="brand-caret">|</span></span>
            <svg className="brand-chip" viewBox="0 0 48 48" aria-hidden="true">
              <rect x="13" y="13" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <path d="M20 20h8v8h-8zM20 7v6m8-6v6M20 35v6m8-6v6M7 20h6m-6 8h6m22-8h6m-6 8h6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </a>
          <nav className="links" aria-label="Sections">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{label}</a>
            ))}
          </nav>
          <button className="kbtn" type="button" onClick={() => setPaletteOpen(true)} aria-label="Search the site">
            <FiSearch />
            <span>Search</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <div className="prog" ref={prog} />
      </header>
      <nav
        id="drawer"
        className={'drawer' + (open ? ' open' : '')}
        aria-label="Sections"
        onClick={(e) => e.target.closest('a') && setOpen(false)}
      >
        {SECTIONS.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
    </>
  );
}
