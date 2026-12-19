"use client";
import { motion } from "framer-motion";
import { profile, socials } from "@/lib/data";
import { socialIcon } from "./icons";
import { FaLocationDot, FaGraduationCap } from "react-icons/fa6";

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-6 lg:self-start">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 120 }}
        className="relative mx-auto aspect-square w-56 overflow-hidden rounded-full border-2 border-line bg-gradient-to-b from-blue/30 to-panel lg:w-full lg:max-w-[296px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/deepak.png" alt="Deepak Sen" className="h-full w-full object-cover object-top" />
        <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.4 }} className="absolute bottom-4 right-6 grid h-8 w-8 place-items-center rounded-full border border-line bg-bg text-lg" aria-label="Open to work">👋</motion.span>
      </motion.div>
      <h1 className="mt-4 text-2xl font-semibold">{profile.name}</h1>
      <p className="text-xl font-light text-mute">{profile.handle}</p>
      <p className="mt-3 text-[15px] leading-relaxed">{profile.bio}</p>
      <a href="#contact" className="mt-4 block rounded-md border border-line bg-panel py-1.5 text-center text-sm font-medium transition hover:border-mute">Hire me</a>
      <ul className="mt-4 space-y-2 text-sm text-mute">
        <li className="flex items-center gap-2"><FaLocationDot />{profile.location}</li>
        <li className="flex items-center gap-2"><FaGraduationCap />{profile.education}</li>
        {socials.map((s) => { const I = socialIcon[s.key]; return (
          <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-blue"><I />{s.label}</a></li>); })}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        {["Open to work", "Freelance", "MERN"].map((t) => <span key={t} className="rounded-full border border-green/40 bg-green/10 px-2.5 py-1 text-green">{t}</span>)}
      </div>
    </aside>);
}
