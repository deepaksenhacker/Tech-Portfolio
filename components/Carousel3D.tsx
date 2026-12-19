"use client";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaBookBookmark } from "react-icons/fa6";
import { projects } from "@/lib/data";
import { Tool } from "./icons";

const hues = ["#58a6ff", "#3fb950", "#f0b429", "#bc8cff", "#ff7b72"];

export function Carousel3D() {
  const ref = useRef<HTMLDivElement>(null);
  const n = projects.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, -360 * ((n - 1) / n)]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.round(v * (n - 1)))));
  const [w, setW] = useState(1200);
  useEffect(() => { const f = () => setW(window.innerWidth); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const cardW = Math.min(w * 0.78, 400);
  const radius = Math.round(cardW / 2 / Math.tan(Math.PI / n)) + 70;
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="work" ref={ref} style={{ height: `${n * 90 + 60}vh` }} className="relative">
      <div className="sticky top-[49px] flex h-[calc(100vh-49px)] flex-col items-center justify-center overflow-hidden" style={{ perspective: 1500 }}>
        <div className="glow absolute inset-0" />
        <div className="pointer-events-none absolute top-6 z-10 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">My work</h2>
          <p className="mt-1 text-sm text-mute">Scroll to spin the carousel, click a card to open the repo</p>
        </div>
        <motion.div style={{ rotateY, transformStyle: "preserve-3d", width: cardW, height: Math.min(440, cardW * 1.15), z: -radius }} className="relative mt-10">
          {projects.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} aria-label={`Open ${p.name}`}
              className="absolute inset-0 flex flex-col rounded-2xl border bg-panel p-5 shadow-2xl transition-[filter] duration-300 hover:brightness-125"
              style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)`, borderColor: hues[i % hues.length] + "99",
                backgroundImage: `linear-gradient(160deg, ${hues[i % hues.length]}22, transparent 55%)`, filter: active === i ? "none" : "brightness(.6)" }}>
              <div className="flex items-center gap-2 text-sm text-mute"><FaBookBookmark />{p.kind === "app" ? "Mobile app" : "Website"}<span className="ml-auto">{p.year}</span></div>
              <h3 className="mt-3 text-2xl font-bold" style={{ color: hues[i % hues.length] }}>{p.name}</h3>
              <p className="mt-1 text-sm">{p.tagline}</p>
              <p className="mt-3 flex-1 text-sm text-mute">{p.problem}</p>
              <div className="mb-3 flex flex-wrap gap-2">{p.tools.slice(0, 5).map((t) => <Tool key={t} id={t} showLabel={false} />)}</div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue">Open repository <FaArrowRight /></span>
            </Link>))}
        </motion.div>
        <div className="absolute bottom-6 flex w-60 flex-col items-center gap-2">
          <span className="text-sm text-mute">{active + 1} / {n} · {projects[active].name}</span>
          <div className="h-1 w-full overflow-hidden rounded-full bg-line"><motion.div style={{ width: bar }} className="h-full bg-green" /></div>
        </div>
      </div>
    </section>);
}
