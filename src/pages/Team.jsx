import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './PageTheme.css';

const disciplines = [
  { number: '01', title: 'Product thinking', text: 'We start with the people, needs, and decisions the product must serve.' },
  { number: '02', title: 'Design with purpose', text: 'We shape clear, considered experiences around real workflows.' },
  { number: '03', title: 'Engineering that lasts', text: 'We build reliable systems with performance, maintainability, and growth in mind.' },
];

const steps = [
  { number: '01', title: 'Understand', text: 'Align on the goal, audience, constraints, and what success should look like.' },
  { number: '02', title: 'Shape', text: 'Turn the brief into a product direction, experience, and practical plan.' },
  { number: '03', title: 'Build', text: 'Design and engineering move together, with regular reviews and clear progress.' },
  { number: '04', title: 'Improve', text: 'Launch with care, learn from use, and keep making the product better.' },
];

const Team = () => {
  useEffect(() => {
    document.title = 'Our Team | Vincie Studios';
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'Learn how Vincie Studios brings product strategy, design, and engineering together to build thoughtful digital products.'
    );
  }, []);

  return (
    <main className="page-container team-page">
      <motion.header className="team-hero" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <p className="team-eyebrow">THE PEOPLE BEHIND THE PRODUCT</p>
        <h1>Small studio.<br /><span>Thoughtful work.</span></h1>
        <p className="team-intro">Vincie Studios brings product thinking, design, and engineering into one collaborative team. We work closely with founders and businesses to turn ambitious ideas into useful, polished digital products.</p>
      </motion.header>

      <section className="team-disciplines" aria-label="How we work">
        {disciplines.map((item) => (
          <article className="team-discipline" key={item.number}>
            <span className="team-index">{item.number}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="team-method">
        <div className="team-method-heading">
          <p className="team-eyebrow">FROM FIRST CONVERSATION TO LAUNCH</p>
          <h2>One team, working<br />through the whole journey.</h2>
        </div>
        <div className="team-steps">
          {steps.map((step) => (
            <article className="team-step" key={step.number}>
              <span className="team-index">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="team-contact">
        <p className="team-eyebrow">LET’S BUILD SOMETHING USEFUL</p>
        <h2>Have a product in mind?</h2>
        <p>Tell us what you’re working on. We’ll bring the right mix of product, design, and engineering thinking to the conversation.</p>
        <a href="/contact">Talk to the studio <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
};

export default Team;
