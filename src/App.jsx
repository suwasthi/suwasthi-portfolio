import { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { AppContext } from './context';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import ProjectSheet from './components/ProjectSheet.jsx';
import Journey from './components/Journey.jsx';
import Skills from './components/Skills.jsx';
import Awards from './components/Awards.jsx';
import Contact from './components/Contact.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import { FiArrowUp } from 'react-icons/fi';

export default function App() {
  const [toast, setToast] = useState('');
  const toastTimer = useRef();
  const [projectId, setProjectId] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [consoleView, setConsoleView] = useState('scope');
  const [showTop, setShowTop] = useState(false);

  const say = useCallback((m) => {
    setToast(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const copy = useCallback(async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      say(`Copied ${label || text}`);
    } catch {
      say(`Copy isn't available here: ${text}`);
    }
  }, [say]);

  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const ctx = useMemo(() => ({
    say, copy, openProject: setProjectId, setPaletteOpen, consoleView, setConsoleView,
  }), [say, copy, consoleView]);

  return (
    <AppContext.Provider value={ctx}>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <footer className="foot">
        <div className="wrap">
          <span>© 2026 Suwasthiga Nagendramoorthy</span>
        </div>
      </footer>
      <ProjectSheet id={projectId} onClose={() => setProjectId(null)} onNav={setProjectId} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <div className={'toast' + (toast ? ' show' : '')} role="status">{toast}</div>
      <button
        className={'totop' + (showTop ? ' show' : '')}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FiArrowUp />
      </button>
    </AppContext.Provider>
  );
}
