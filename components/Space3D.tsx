"use client";
import { motion, useReducedMotion } from "framer-motion";

function Cube({ size, left, top, color, dur }: { size: number; left: string; top: string; color: string; dur: number }) {
  const reduce = useReducedMotion(); const h = size / 2;
  const faces = [`rotateY(0deg) translateZ(${h}px)`, `rotateY(90deg) translateZ(${h}px)`, `rotateY(180deg) translateZ(${h}px)`, `rotateY(270deg) translateZ(${h}px)`, `rotateX(90deg) translateZ(${h}px)`, `rotateX(-90deg) translateZ(${h}px)`];
  return (
    <div className="absolute" style={{ left, top, width: size, height: size, perspective: 800 }}>
      <motion.div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}
        animate={reduce ? {} : { rotateX: 360, rotateY: 360, y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: dur, ease: "linear" }}>
        {faces.map((t, i) => <div key={i} className="absolute inset-0 border" style={{ transform: t, borderColor: color, background: color + "10" }} />)}
      </motion.div></div>);
}

export function Space3D() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue/10 blur-3xl" />
      <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />
      <Cube size={70} left="6%" top="18%" color="#22d3ee" dur={26} />
      <Cube size={50} left="90%" top="12%" color="#f0abfc" dur={22} />
      <Cube size={90} left="84%" top="62%" color="#a3e635" dur={34} />
      <Cube size={40} left="10%" top="70%" color="#f0abfc" dur={20} />
      <div className="absolute inset-x-0 bottom-0 h-[45%] overflow-hidden opacity-40" style={{ perspective: 600 }}>
        <div className="absolute -inset-x-1/2 bottom-0 h-[200%] origin-bottom" style={{ transform: "rotateX(72deg)", backgroundImage: "linear-gradient(#2c2554 1px, transparent 1px), linear-gradient(90deg, #2c2554 1px, transparent 1px)", backgroundSize: "64px 64px", animation: "floor 2.4s linear infinite", maskImage: "linear-gradient(to top, #000, transparent 70%)" }} />
      </div>
    </div>);
}
