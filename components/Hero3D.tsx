"use client";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { FaDownload, FaArrowDown } from "react-icons/fa6";
import { profile, socials, projects } from "@/lib/data";
import { Tool, toolMeta, socialIcon } from "./icons";

const roles = ["MERN Stack Developer", "Next.js Engineer", "React Native Builder", "Freelancer from Pali"];
const orbit = ["react", "nextjs", "nodejs", "mongodb", "postgresql", "prisma", "tailwind", "javascript", "reactnative", "git"];

export function Hero3D() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 16 }), sy = useSpring(my, { stiffness: 80, damping: 16 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const [r, setR] = useState(0);
  useEffect(() => { const t = setInterval(() => setR((v) => (v + 1) % roles.length), 2400); return () => clearInterval(t); }, []);
  const [radius, setRadius] = useState(250);
  useEffect(() => { const f = () => setRadius(window.innerWidth < 640 ? 150 : window.innerWidth < 1024 ? 210 : 270); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);

  return (
    <section id="home" className="glow relative flex min-h-[calc(100vh-49px)] items-center overflow-hidden"
      onMouseMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-10 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-mute">Hi, I&apos;m</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</motion.h1>
          <div className="mt-3 h-9 overflow-hidden text-2xl text-blue">
            <AnimatePresence mode="wait"><motion.p key={r} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>{roles[r]}</motion.p></AnimatePresence>
          </div>
          <p className="mt-4 max-w-lg text-mute">{profile.bio}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-md bg-green px-4 py-2 text-sm font-semibold text-black hover:brightness-110"><FaArrowDown />See my work</a>
            <a href="/Deepak_Sen_Resume.docx" download className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-4 py-2 text-sm font-semibold hover:border-blue/60"><FaDownload />Resume</a>
          </div>
          <div className="mt-6 flex gap-3">{socials.map((s) => { const I = socialIcon[s.key]; return (
            <motion.a key={s.key} whileHover={{ y: -4, scale: 1.1 }} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-panel text-lg hover:border-blue/60"><I /></motion.a>); })}</div>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center">
            {[[projects.length, "Projects"], [projects.filter((p) => p.live).length, "Live sites"], ["8.48", "BCA CGPA"]].map(([n, l]) => (
              <div key={String(l)} className="rounded-lg border border-line bg-panel/80 p-3"><div className="text-2xl font-bold text-green">{n}</div><div className="text-xs text-mute">{l}</div></div>))}
          </div>
        </div>

        <div className="order-1 flex h-[420px] items-center justify-center sm:h-[560px] lg:order-2" style={{ perspective: 1400 }}>
          <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative h-[320px] w-[260px] sm:h-[440px] sm:w-[360px]">
            <div className="absolute inset-4 rounded-[40%] bg-gradient-to-b from-blue/40 via-green/10 to-transparent blur-2xl" style={{ transform: "translateZ(-60px)" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img src="/deepak.png" alt="Deepak Sen" animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,.6)]" style={{ transform: "translateZ(40px)" }} />
            <motion.div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d", transform: "rotateX(-18deg)" }}
              animate={reduce ? {} : { rotateY: 360 }} transition={{ repeat: Infinity, duration: 26, ease: "linear" }}>
              {orbit.map((k, i) => { const m = toolMeta[k]; return (
                <div key={k} className="absolute -left-7 -top-7 grid h-14 w-14 place-items-center rounded-xl border border-line bg-panel/90 text-3xl shadow-lg"
                  style={{ transform: `rotateY(${(360 / orbit.length) * i}deg) translateZ(${radius}px)`, backfaceVisibility: "hidden" }} title={m.label}><m.Icon style={{ color: m.color }} /></div>); })}
            </motion.div>
          </motion.div>
        </div>
      </div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-xs text-mute sm:block">Scroll to explore</motion.div>
    </section>);
}
