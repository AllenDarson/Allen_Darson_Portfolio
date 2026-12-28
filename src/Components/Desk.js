import React, { useEffect, useRef } from 'react';
import '../Css/Desk.css';

export default function Desk() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let frame = 0, x = 0, y = 0;
    const move = e => {
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--ry', `${x * 14}deg`);
        el.style.setProperty('--rx', `${-y * 9}deg`);
      });
    };
    const rest = () => { x = 0; y = 0; el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };
    const events = [['pointermove', move], ['pointerleave', rest], ['pointercancel', rest]];
    events.forEach(([n, f]) => el.addEventListener(n, f, { passive: true }));
    // pause the loops while the desk is off screen
    const io = new IntersectionObserver(([en]) => el.classList.toggle('ad-paused', !en.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect(); cancelAnimationFrame(frame);
      events.forEach(([n, f]) => el.removeEventListener(n, f));
    };
  }, []);

  return (
    <div className="ad-desk" ref={ref}>
      <div className="ad-scene">
        <div className="ad-wall" /><div className="ad-table" /><div className="ad-glow" />
        <a className="ad-obj ad-frame" href="#about" aria-label="About me">
          <img src="/portfolio-Photoroom.jpg" alt="Allen Darson" /><b>About</b>
        </a>
        <a className="ad-obj ad-monitor" href="#projects" aria-label="Projects">
          <span className="ad-screen">
            <i>$ ping 8.8.8.8</i><i>64 bytes: time=12ms</i><i>$ show ip route</i><i>O 10.0.0.0/24 via Gi0/1</i>
          </span><b>Projects</b>
        </a>
        <a className="ad-obj ad-rack" href="#skills" aria-label="Skills">
          {[0, 1, 2, 3].map(n => <span key={n} style={{ '--n': n }} />)}<u /><u /><b>Skills</b>
        </a>
        <a className="ad-obj ad-router" href="#contact-section" aria-label="Contact">
          <em /><em /><s /><s /><s /><span className="ad-ports">{[0,1,2,3,4].map(n => <i key={n} style={{ '--n': n }} />)}</span><b>Contact</b>
        </a>
        <svg className="ad-cables" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          {['M250 140 C250 210 230 230 235 250', 'M250 255 C280 290 310 290 335 265', 'M340 135 C390 170 390 220 355 250'].map(d => (
            <g key={d}><path d={d} /><path d={d} className="ad-data" /></g>
          ))}
        </svg>
      </div>
    </div>
  );
}
