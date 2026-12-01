import { useEffect, useMemo, useRef, useState } from 'react';
import { FiHash, FiFolder, FiCopy, FiTerminal, FiSearch, FiCornerDownLeft } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa6';
import { PROJECTS, PROFILE } from '../data';
import { useApp } from '../context';
import { SECTIONS } from './Nav.jsx';

export default function CommandPalette({ open, onClose }) {
  const { openProject, copy, setConsoleView } = useApp();
  const dlg = useRef(null);
  const listRef = useRef(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);

  const items = useMemo(() => [
    ...SECTIONS.map(([id, label]) => ({
      g: 'Go to', label, icon: FiHash,
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
    })),
    ...PROJECTS.map((p) => ({ g: 'Projects', label: p.t, icon: FiFolder, run: () => openProject(p.id) })),
    { g: 'Actions', label: 'Copy my email', icon: FiCopy, run: () => copy(PROFILE.email, 'my email') },
    {
      g: 'Actions', label: 'Open the terminal', icon: FiTerminal,
      run: () => { setConsoleView('term'); document.getElementById('console')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); },
    },
    { g: 'Links', label: 'GitHub', icon: FaGithub, href: PROFILE.github },
    { g: 'Links', label: 'LinkedIn', icon: FaLinkedin, href: PROFILE.linkedin },
    { g: 'Links', label: 'Medium', icon: FaMedium, href: PROFILE.medium },
  ], [openProject, copy, setConsoleView]);

  const list = items.filter((it) => (it.label + ' ' + it.g).toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const d = dlg.current;
    if (open && !d.open) { setQ(''); setSel(0); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => {
    const el = listRef.current?.querySelector('[aria-selected="true"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  const choose = (it) => {
    onClose();
    if (it.run) setTimeout(it.run, 30);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && list[sel]) {
      e.preventDefault();
      listRef.current?.querySelector('[aria-selected="true"]')?.click();
    }
  };

  let lastGroup = '';
  return (
    <dialog
      ref={dlg}
      className="palette"
      aria-label="Search the site"
      onClose={onClose}
      onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}
    >
      <div className="pl-in">
        <div className="pl-search">
          <FiSearch aria-hidden="true" />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="Jump to a section, project or link" aria-label="Search"
            role="combobox" aria-expanded="true" aria-controls="pl-list"
          />
          <kbd>Esc</kbd>
        </div>
        <div className="pl-list" id="pl-list" role="listbox" ref={listRef}>
          {list.length === 0 && <p className="pl-empty">No results for “{q}”.</p>}
          {list.map((it, i) => {
            const head = it.g !== lastGroup ? <div className="pl-g" key={'g' + it.g}>{it.g}</div> : null;
            lastGroup = it.g;
            const Icon = it.icon;
            const props = {
              role: 'option', 'aria-selected': i === sel, className: 'pl-item',
              onMouseMove: () => setSel(i),
            };
            const inner = <><Icon aria-hidden="true" /><span>{it.label}</span>{i === sel && <FiCornerDownLeft className="pl-enter" aria-hidden="true" />}</>;
            return (
              <div key={it.g + it.label}>
                {head}
                {it.href
                  ? <a {...props} href={it.href} onClick={() => onClose()}>{inner}</a>
                  : <button {...props} type="button" onClick={() => choose(it)}>{inner}</button>}
              </div>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
