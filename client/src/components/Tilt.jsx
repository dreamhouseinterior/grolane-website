import { useRef } from 'react';

// Wrap any card to give it a gentle 3D tilt that follows the mouse.
export default function Tilt({ children, className = '', max = 7 }) {
  const ref = useRef(null);
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const move = (e) => {
    if (still()) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg)`;
  };
  const leave = () => { ref.current.style.transform = ''; };

  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`transition-transform duration-200 ease-out ${className}`} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}