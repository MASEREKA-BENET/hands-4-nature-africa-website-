import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';

export default function AnimatedHero({ eyebrow, title, summary, slides, actions, breadcrumbs, compact = false }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manualPlayback, setManualPlayback] = useState(false);
  const current = slides.length ? active % slides.length : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    slides.forEach((slide, index) => {
      if (index === 0) return;
      const image = new Image();
      image.decoding = 'async';
      image.src = slide.src;
    });
  }, [slides]);

  useEffect(() => {
    setActive(0);
    setPaused(false);
    setManualPlayback(false);
  }, [slides]);

  useEffect(() => {
    if (slides.length < 2 || paused || (reducedMotion && !manualPlayback)) return undefined;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, manualPlayback, slides.length]);

  return (
    <section className={`cinematic-hero ${compact ? 'cinematic-hero-compact' : 'cinematic-hero-home'} ${paused ? 'slideshow-paused' : ''}`} aria-label={eyebrow}>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <img key={slide.src} className={`hero-slide ${index === current ? 'hero-slide-active' : ''}`} src={slide.src} alt="" loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" />
        ))}
      </div>
      <div className="cinematic-overlay" aria-hidden="true" />
      <div className="wrap cinematic-content">
        {eyebrow && <div className="eyebrow eyebrow-light"><span />{eyebrow}</div>}
        <h1>{title}</h1>
        {summary && <p className="cinematic-summary">{summary}</p>}
        {actions?.length > 0 && <div className="hero-actions">{actions.map((action) => <Link className={`button ${action.primary ? 'button-green' : 'button-outline'}`} to={action.to} key={action.label}>{action.label}<ArrowRight size={17} /></Link>)}</div>}
        {breadcrumbs && <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{breadcrumbs}</span></div>}
      </div>
      {slides.length > 0 && <span className="slideshow-credit">{slides[current].label}</span>}
      {slides.length > 1 && <div className="slideshow-controls" role="group" aria-label="Hero slideshow controls">
        {(() => {
          const shouldPause = paused || (reducedMotion && !manualPlayback);
          return <button className="slideshow-toggle" type="button" aria-label={shouldPause ? 'Play hero slideshow' : 'Pause hero slideshow'} aria-pressed={!shouldPause} onClick={() => shouldPause ? (setManualPlayback(true), setPaused(false)) : setPaused(true)}>{shouldPause ? <Play size={15} /> : <Pause size={15} />}</button>;
        })()}
        <div className="slideshow-dots" aria-label="Choose a hero photograph">{slides.map((slide, index) => <button key={slide.src} type="button" className={`slideshow-dot ${index === current ? 'active' : ''}`} aria-label={`Show photograph ${index + 1} of ${slides.length}`} aria-pressed={index === current} onClick={() => setActive(index)} />)}</div>
      </div>}
    </section>
  );
}
