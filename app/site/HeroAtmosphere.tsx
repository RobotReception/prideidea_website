"use client";
import { useEffect, useRef } from "react";

const paths = [
 "M-100 0 Q400 260 800 -40", "M880 -40 Q1280 260 1780 0",
 "M-100 190 C120 180 280 340 500 425", "M1780 190 C1560 180 1400 340 1180 425",
 "M-100 475 Q210 430 500 510", "M1780 475 Q1470 430 1180 510",
 "M-100 820 C120 820 310 640 500 600", "M1780 820 C1560 820 1370 640 1180 600",
 "M-70 1000 Q390 800 790 875", "M1750 1000 Q1290 800 890 875",
 "M270 -80 C220 300 420 600 340 1020", "M1410 -80 C1460 300 1260 600 1340 1020",
 "M235 -70 Q270 240 500 370", "M1445 -70 Q1410 240 1180 370"
];
export function HeroAtmosphere() {
 const svgRef = useRef<SVGSVGElement>(null);
 useEffect(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => motion.matches ? svgRef.current?.pauseAnimations() : svgRef.current?.unpauseAnimations();
  sync(); motion.addEventListener("change",sync);
  return () => motion.removeEventListener("change",sync);
 },[]);
 return <div className="pi-hero-scene" aria-hidden="true">
  <div className="pi-hero-ambient" />
  <svg ref={svgRef} className="pi-hero-flow pi-hero-orbits" viewBox="0 0 1680 940" preserveAspectRatio="xMidYMid slice" focusable="false">
   {paths.map((path,index) => <g key={path}>
    <path d={path} className="pi-orbit-track" fill="none" />
    <path d={path} className="pi-orbit-signal" fill="none" strokeDasharray="3 38"><animate attributeName="stroke-dashoffset" from="0" to={index%2 ? "410" : "-410"} dur={`${28+index}s`} repeatCount="indefinite" /></path>
    <g><circle r="9" className="pi-orbit-halo"/><circle r="3" className="pi-orbit-dot"/><animateMotion path={path} dur={`${22+index*2}s`} begin={`${-index*3}s`} repeatCount="indefinite" /></g>
   </g>)}
  </svg>
  <div className="pi-hero-quiet" />
 </div>;
}
