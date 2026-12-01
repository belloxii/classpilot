"use client";

import { useState } from "react";

const features = [
  { number: "01", title: "Plan with AI", description: "Turn a teaching idea into a structured programme, curriculum and session plan." },
  { number: "02", title: "Create everything", description: "Prepare lessons, assignments, presentations, flyers and learning resources." },
  { number: "03", title: "Launch your website", description: "Publish a professional event page with registration and payment options." },
  { number: "04", title: "Teach your way", description: "Coordinate WhatsApp-first learning or integrated online classroom sessions." },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="ClassPilot AI home"><span className="brand-mark">C</span><span>classpilot<span className="brand-ai"> AI</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "Close" : "Menu"}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#pilot" onClick={() => setMenuOpen(false)}>Pilot programme</a>
          <a className="nav-cta" href="mailto:hello@classpilot.ai?subject=ClassPilot%20AI%20early%20access">Get early access</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot" /> THE AI-POWERED MASTERCLASS PLATFORM</div>
          <h1>Your knowledge deserves a <span>better stage.</span></h1>
          <p className="hero-copy">From the first idea to the final certificate, ClassPilot AI helps you plan, create, promote and deliver remarkable learning experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="mailto:hello@classpilot.ai?subject=ClassPilot%20AI%20early%20access">Get early access <span aria-hidden="true">↗</span></a><a className="button button-secondary" href="#how-it-works">Explore the platform <span aria-hidden="true">↓</span></a></div>
          <div className="hero-note"><span className="avatar-stack"><i>✦</i><i>◎</i><i>↗</i></span><span>For instructors, creators and learning communities</span></div>
        </div>
        <div className="product-preview" aria-label="Illustrative ClassPilot event workspace preview">
          <div className="preview-top"><div className="window-dots"><i /><i /><i /></div><span>YOUR EVENT WORKSPACE</span><span className="preview-live">● WORKSPACE PREVIEW</span></div>
          <div className="preview-body"><aside className="preview-sidebar"><div className="preview-logo">C</div><div className="side-active">▦</div><div>◫</div><div>✧</div><div>▤</div><div>◎</div></aside><div className="preview-main"><div className="preview-heading"><div><small>MONDAY, YOUR NEXT BIG IDEA</small><h3>Good morning, Instructor</h3><p>Everything you need to run your next class.</p></div><span className="preview-add">＋ New event</span></div><div className="preview-stats"><div><small>ACTIVE EVENTS</small><strong>—</strong><em>Ready when you are</em></div><div><small>REGISTRATIONS</small><strong>—</strong><em>Build your audience</em></div><div><small>EVENT REVENUE</small><strong>—</strong><em>Track verified payments</em></div></div><div className="preview-work"><div className="preview-card"><div className="card-head"><strong>Start with an idea</strong><span>✧ AI STUDIO</span></div><div className="prompt-box">I want to teach beginners how to build professional websites using AI tools...</div><div className="prompt-footer"><span>AI will help structure your programme</span><b>Generate plan ↗</b></div></div><div className="preview-card mini-card"><strong>Your event toolkit</strong><div className="tool-row"><span>✧</span><div><b>AI curriculum</b><small>Plan your lessons</small></div></div><div className="tool-row"><span>▧</span><div><b>Website builder</b><small>Publish your event</small></div></div><div className="tool-row"><span>◉</span><div><b>Classroom</b><small>Teach your way</small></div></div></div></div></div></div>
        </div>
      </section>

      <section className="trust-strip"><span>ONE CONNECTED WORKSPACE</span><div><b>IDEA</b><i>→</i><b>CONTENT</b><i>→</i><b>LAUNCH</b><i>→</i><b>TEACH</b><i>→</i><b>GROW</b></div></section>

      <section className="section features-section" id="platform"><div className="section-heading"><div className="eyebrow">THE CLASSPILOT WORKFLOW</div><h2>Everything behind a great class.<br/><span>Finally in one place.</span></h2><p>Replace disconnected tools and repetitive admin with one intelligent workspace built around the way instructors actually work.</p></div><div className="feature-grid">{features.map((feature) => <article className="feature-card" key={feature.number}><span className="feature-number">{feature.number}</span><div className="feature-icon">{["✧", "▧", "↗", "◉"][Number(feature.number) - 1]}</div><h3>{feature.title}</h3><p>{feature.description}</p><a href="#how-it-works">Explore workflow <span>↗</span></a></article>)}</div></section>

      <section className="section workflow-section" id="how-it-works"><div className="workflow-copy"><div className="eyebrow">FROM PROMPT TO PROGRAMME</div><h2>One idea.<br/><span>A complete class.</span></h2><p>Describe what you want to teach. ClassPilot AI helps assemble the curriculum, materials, event page and delivery workflow. You review and approve before anything goes live.</p><a className="text-link" href="mailto:hello@classpilot.ai?subject=ClassPilot%20AI%20demo">Talk to us about the pilot ↗</a></div><div className="workflow-steps"><div className="workflow-step"><span>01</span><div><b>Tell us what you want to teach</b><p>Start with a topic, audience and the outcome you want learners to achieve.</p></div><i>✧</i></div><div className="workflow-step"><span>02</span><div><b>Review your AI-generated plan</b><p>Shape your curriculum, lessons, exercises and promotional content.</p></div><i>▤</i></div><div className="workflow-step"><span>03</span><div><b>Publish and welcome learners</b><p>Launch your event page, collect registrations and coordinate communication.</p></div><i>↗</i></div><div className="workflow-step"><span>04</span><div><b>Teach, assess and grow</b><p>Manage sessions, assignments, certificates and event performance.</p></div><i>◎</i></div></div></section>

      <section className="pilot-section" id="pilot"><div className="pilot-inner"><div><div className="eyebrow">FIRST REAL-WORLD PILOT</div><h2>Built with instructors.<br/><span>Tested in a real class.</span></h2><p>Our first pilot is an AI Website Creation Masterclass. It will help validate the complete journey—from curriculum planning and event publishing to participant learning and feedback.</p><a className="button button-light" href="mailto:hello@classpilot.ai?subject=AI%20Website%20Creation%20Masterclass">Follow the pilot <span>↗</span></a></div><div className="pilot-date-card"><span className="date-label">PILOT PROGRAMME</span><strong>AI</strong><b>Website Creation<br/>Masterclass</b><div className="date-divider"/><span>PLANNED DATE</span><strong className="date-value">06 <small>DEC</small></strong><small>2026 · Practical learning</small></div></div></section>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">C</span><span>classpilot<span className="brand-ai"> AI</span></span></a><span>Plan. Create. Teach. Grow.</span><span>© {new Date().getFullYear()} ClassPilot AI</span></footer>
    </main>
  );
}
