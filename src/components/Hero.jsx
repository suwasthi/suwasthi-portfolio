import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa6';
import { PROFILE, ROLES } from '../data';
import { useMagnetic, useTilt, useTyping } from '../hooks';
import photo from '../assets/photo.jpg';

export default function Hero() {
  const role = useTyping(ROLES);
  const tilt = useTilt(12);
  const m1 = useMagnetic(0.25);
  const m2 = useMagnetic(0.25);

  const spotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero" id="home" onPointerMove={spotlight}>
      <div className="wrap">
        <div className="hero-txt">
          <div className="hi">Hi, I'm</div>
          <h1 className="name" aria-label={PROFILE.first}>
            {[...PROFILE.first].map((c, i) => (
              <span key={i} aria-hidden="true" style={{ '--i': i }}>{c}</span>
            ))}
          </h1>
          <div className="role" aria-live="polite">{role}<span className="caret" aria-hidden="true" /></div>
          <p className="one">
            I build things from the circuit up: FPGAs, microcontrollers, and the web and mobile apps that sit on top.
          </p>
          <div className="cta">
            <a ref={m1} className="btn solid" href="#projects">See my work</a>
            <a ref={m2} className="btn line" href="#contact">Get in touch</a>
          </div>
          <div className="soc">
            <a href={PROFILE.github} aria-label="GitHub"><FaGithub /><span>GitHub</span></a>
            <a href={PROFILE.linkedin} aria-label="LinkedIn"><FaLinkedin /><span>LinkedIn</span></a>
            <a href={PROFILE.medium} aria-label="Medium"><FaMedium /><span>Medium</span></a>
          </div>
        </div>

        <div className="hphoto tilt" ref={tilt}>
          <div className="tilt-in">
            <img src={photo} alt="Portrait of Suwasthiga Nagendramoorthy" width="640" height="640" />
            <span className="glare" aria-hidden="true" />
            <div className="badge b1"><i />Open to opportunities</div>
            <div className="badge b2">Computer Engineering, UoM</div>
          </div>
        </div>
      </div>
    </section>
  );
}
