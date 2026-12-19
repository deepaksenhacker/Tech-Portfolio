"use client";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import type { ReactNode } from "react";

export function Tilt({ children, className = "", max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15 }), sy = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const gx = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]), gy = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(255,255,255,.14), transparent 60%)`;
  return (
    <motion.div
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`relative rounded-2xl border border-line bg-panel/80 backdrop-blur ${className}`}>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ backgroundImage: glare }} />
      {children}
    </motion.div>);
}
