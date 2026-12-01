import { useState } from 'react';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa6';
import { FiCopy, FiMail, FiSend } from 'react-icons/fi';
import { PROFILE } from '../data';
import { useApp } from '../context';
import { useMagnetic } from '../hooks';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const { copy, say } = useApp();
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const m1 = useMagnetic(0.2), m2 = useMagnetic(0.2), m3 = useMagnetic(0.2);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    const url = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Hello from ' + name.trim())}&body=${encodeURIComponent(msg.trim() + '\n\n' + name.trim())}`;
    try { window.location.href = url; } catch { /* sandboxed previews can block this */ }
    say('Opening your email app. If nothing opens, copy my email instead.');
  };

  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <Reveal>
          <h2>Let's build something.</h2>
          <p>Looking for an embedded, FPGA or software engineer? I'd love to hear from you.</p>
          <div className="cline">
            <FiMail aria-hidden="true" />
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button type="button" onClick={() => copy(PROFILE.email, 'my email')}><FiCopy aria-hidden="true" /> Copy</button>
          </div>
          <div className="big-soc">
            <a ref={m1} href={PROFILE.github}><FaGithub aria-hidden="true" />GitHub</a>
            <a ref={m2} href={PROFILE.linkedin}><FaLinkedin aria-hidden="true" />LinkedIn</a>
            <a ref={m3} href={PROFILE.medium}><FaMedium aria-hidden="true" />Medium</a>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <form className="msg" onSubmit={submit}>
            <h3>Send me a message</h3>
            <label htmlFor="mName">Your name</label>
            <input id="mName" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="mText">Message</label>
            <textarea
              id="mText" required value={msg} onChange={(e) => setMsg(e.target.value)}
              placeholder="Hi Suwasthiga, we have a role that might suit you..."
            />
            <button className="btn" type="submit"><FiSend aria-hidden="true" /> Write email</button>
            <small>This opens your email app with the message ready to send. Referees are available on request.</small>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
