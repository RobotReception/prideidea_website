"use client";

import { useEffect, useRef, useState } from "react";

type Field = { height: number; paths: string[] };

/** Continuous paths follow the actual section boundaries in document space. */
export function PageAtmosphere() {
  const host = useRef<HTMLDivElement>(null);
  const [field, setField] = useState<Field>({ height: 1, paths: [] });

  useEffect(() => {
    const canvas = host.current?.parentElement;
    if (!canvas) return;
    const measure = () => {
      const origin = canvas.getBoundingClientRect().top;
      const height = canvas.offsetHeight;
      const hero = canvas.querySelector<HTMLElement>(".pi-home-hero, .pi-page-intro");
      const start = hero ? hero.getBoundingClientRect().bottom - origin - 130 : 100;
      const boundaries = [...canvas.querySelectorAll<HTMLElement>("main > section.pi-section, main > .pi-home-closeout, .pi-footer")]
        .map(section => section.getBoundingClientRect().bottom - origin)
        .filter(y => y > start + 100);
      const points = [start, ...boundaries, height + 80];
      const paths = [0, 1, 2].map(lane => {
        const right = lane === 1;
        const xs = lane === 2 ? [28, 115, 40, 175, 60] : [155, 305, 85, 250, 125];
        const xAt = (index: number) => right ? 1440 - xs[(index + 2) % xs.length] : xs[index % xs.length];
        let path = `M ${xAt(0)} ${points[0]}`;
        for (let index = 1; index < points.length; index++) {
          const before = points[index - 1];
          const next = points[index];
          const bend = (next - before) * .55;
          path += ` C ${xAt(index - 1)} ${before + bend}, ${xAt(index)} ${next - bend}, ${xAt(index)} ${next}`;
        }
        return path;
      });
      setField(previous => previous.height === height && previous.paths.join() === paths.join() ? previous : { height, paths });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    measure();
    return () => observer.disconnect();
  }, []);

  return <div className="pi-page-atmosphere" ref={host} aria-hidden="true">
    <div className="pi-page-glow" />
    <svg className="pi-page-paths" viewBox={`0 0 1440 ${field.height}`} preserveAspectRatio="none" fill="none">
      {field.paths.map((path, index) => <g key={path} className={`pi-page-lane pi-page-lane-${index}`}>
        <path className="pi-page-track" d={path} />
        <path className="pi-page-signal" d={path} pathLength="1000" />
        {[0, 1, 2, 3].map(particle => <g className="pi-page-pulse" key={particle}>
          <circle r="10" opacity=".12" /><circle r="3" />
          <animateMotion dur={`${28 + index * 4}s`} begin={`-${particle * (7 + index)}s`} repeatCount="indefinite" path={path} />
        </g>)}
      </g>)}
    </svg>
  </div>;
}
