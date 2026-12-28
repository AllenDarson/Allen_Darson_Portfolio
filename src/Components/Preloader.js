import React, { useEffect, useRef } from 'react';

const logs = ['Link up: GigabitEthernet0/1', 'DHCP lease acquired', 'OSPF adjacency: FULL', 'Secure session established'];

export default function Preloader() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    return () => setTimeout(() => {
      if (el.isConnected) return;           // React StrictMode re-run
      const ghost = el.cloneNode(true);     // plays the exit after React removes it
      ghost.classList.add('ad-pl-out');
      document.body.appendChild(ghost);
      setTimeout(() => ghost.remove(), 800);
    });
  }, []);

  return (
    <div className="ad-pl" ref={ref} role="status" aria-label="Loading portfolio">
      <div className="ad-pl-door" /><div className="ad-pl-door" />
      <div className="ad-pl-core">
        <div className="ad-globe" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map(i => <i key={i} style={{ '--a': `${i * 30}deg` }} />)}
          <em /><em /><em /><b />
        </div>
        <p className="ad-pl-name">Allen Darson C</p>
        <ul className="ad-pl-log">
          {logs.map((t, i) => <li key={t} style={{ '--d': `${i * 0.5}s` }}>{t}</li>)}
        </ul>
        <span className="ad-pl-count" />
        <div className="ad-pl-bar"><i /></div>
      </div>
    </div>
  );
}
