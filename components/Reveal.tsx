"use client";
import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // The outer box is observed because it never moves, which prevents flicker at the screen edges
    const observer = new IntersectionObserver(([entry]) => setShow(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <div style={{ transitionDelay: `${delay}ms` }} className={`reveal h-full ${show ? "show" : ""}`}>{children}</div>
    </div>
  );
}
