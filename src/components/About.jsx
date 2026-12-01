import Reveal from './Reveal.jsx';
import Console from './Console.jsx';

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap about">
        <Reveal>
          <h2>Curious about how things work, all the way down.</h2>
          <p className="big">
            I'm a final-year Computer Engineering student who loves the space where hardware meets software.
            Give me a problem and I'll happily go from logic gates to user interfaces to solve it.
          </p>
          <p className="big">Away from the keyboard I'm usually organising something: committees, events, or my batch.</p>
          <div className="facts">
            <span>From Jaffna, Sri Lanka</span>
            <span>University of Moratuwa</span>
            <span>Integrated Computer Engineering</span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Console />
        </Reveal>
      </div>
    </section>
  );
}
