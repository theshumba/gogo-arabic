import { useEffect, useState } from 'react';

// "palm tree added to your word book · heard", top right, gone after a few seconds.
export function Toast({ toast }) {
  const [visible, setVisible] = useState(Boolean(toast));
  useEffect(() => {
    if (!toast) return undefined;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(timer);
  }, [toast]);
  if (!toast || !visible) return null;
  return <div className="toast" role="status"><span className="plus">+</span> {toast.text}</div>;
}

// The place name on a small wood plate when you arrive, fading after two seconds.
export function PlacePlate({ place }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!place) return undefined;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [place]);
  if (!place || !visible) return null;
  return <div className="plate">{place.label}{place.labelAr && <span className="ar" lang="ar">{place.labelAr}</span>}</div>;
}

// Touch only: one round action button (talk or look), and the menu once something is in it.
export function TouchControls({ onAct, onMenu, menuReady }) {
  const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  if (!touch) return menuReady ? <button type="button" className="menu-btn" aria-label="Menu" onClick={onMenu}><i /></button> : null;
  return (
    <>
      <button type="button" className="act-btn" onPointerDown={(e) => { e.stopPropagation(); onAct(); }}>Talk</button>
      {menuReady && <button type="button" className="menu-btn" aria-label="Menu" onPointerDown={(e) => { e.stopPropagation(); onMenu(); }}><i /></button>}
    </>
  );
}
