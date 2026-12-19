"use client";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { FaDownload, FaArrowUpRightFromSquare, FaCircleCheck, FaArrowRight } from "react-icons/fa6";
import { projects, games, toolGroups, aiSkills, experience, focus, certificates, profile, socials } from "@/lib/data";
import { Tool, toolMeta, socialIcon } from "./icons";
import { Media } from "./Media";
import { Tilt } from "./Tilt";

function Wrap({ id, title, sub, children }: { id: string; title: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-16 px-4 py-24">
      <div className="mb-12" style={{ perspective: 800 }}>
        <motion.h2 initial={{ rotateX: -75, opacity: 0, y: 30 }} whileInView={{ rotateX: 0, opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }} style={{ transformOrigin: "50% 100%" }} className="text-4xl font-bold sm:text-5xl">{title}</motion.h2>
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.6 }} style={{ transformOrigin: "left" }} className="mt-3 h-1 w-24 rounded bg-gradient-to-r from-blue to-amber" />
        {sub && <p className="mt-3 text-mute">{sub}</p>}
      </div>{children}
    </section>);
}

const code = [["const ", "deepak", " = {"], ["  role: ", '"MERN & Full Stack Developer"', ","], ["  location: ", '"Pali, Rajasthan, India"', ","],
  ["  building: ", '["DocSaver Plus", "Pulse Chat", "Client websites"]', ","], ["  stack: ", '["Next.js", "React Native", "Node.js", "PostgreSQL", "MongoDB"]', ","],
  ["  learning: ", '["System design", "AWS", "AI agents"]', ","], ["  openToWork: ", "true", ","], ["};", "", ""]];

export function About3D() {
  return (
    <Wrap id="about" title="About me">
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <Tilt className="p-5 font-mono text-[13px] leading-6">
          <div className="mb-3 flex gap-1.5"><i className="h-3 w-3 rounded-full bg-[#ff5f56]" /><i className="h-3 w-3 rounded-full bg-[#ffbd2e]" /><i className="h-3 w-3 rounded-full bg-[#27c93f]" /></div>
          {code.map((l, i) => (<motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
            <span className="text-amber">{l[0]}</span><span className="text-blue">{l[1]}</span><span className="text-mute">{l[2]}</span></motion.div>))}
        </Tilt>
        <Tilt className="flex flex-col justify-center gap-3 p-6">
          <p className="leading-relaxed text-mute">I build secure, scalable web and mobile products with Next.js, React and Node.js, on SQL (Prisma) and NoSQL (MongoDB). I like shipping real things: live client sites, a document-reminder app and a React Native chat app.</p>
          <p className="text-sm"><span className="text-green">Education:</span> {profile.education}</p>
        </Tilt>
      </div></Wrap>);
}

const keys = Object.keys(toolMeta); const N = keys.length;
export function Tools3D() {
  const reduce = useReducedMotion();
  return (
    <Wrap id="tools" title="Tech stack" sub="A sphere of what I work with, and what I know in each area">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="flex h-[420px] items-center justify-center" style={{ perspective: 1000 }}>
          <div className="scale-[.8] sm:scale-100">
            <motion.div className="relative h-0 w-0" style={{ transformStyle: "preserve-3d" }} animate={reduce ? {} : { rotateY: 360 }} transition={{ repeat: Infinity, duration: 28, ease: "linear" }}>
              {keys.map((k, i) => { const m = toolMeta[k]; const phi = Math.acos(1 - (2 * (i + 0.5)) / N); const th = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
                return (<div key={k} title={m.label} className="absolute -left-7 -top-7 grid h-14 w-14 place-items-center rounded-xl border border-line bg-panel text-3xl shadow-lg"
                  style={{ transform: `rotateY(${(th * 180) / Math.PI}deg) rotateX(${90 - (phi * 180) / Math.PI}deg) translateZ(190px)`, backfaceVisibility: "hidden" }}><m.Icon style={{ color: m.color }} /></div>); })}
            </motion.div></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">{toolGroups.map((g) => (
          <Tilt key={g.title} className="p-4"><h3 className="mb-3 text-sm font-semibold text-blue">{g.title}</h3><div className="flex flex-wrap gap-2">{g.items.map((t) => <Tool key={t} id={t} />)}</div></Tilt>))}</div>
      </div></Wrap>);
}

function Grid({ kind, id, title, sub }: { kind: "website" | "app"; id: string; title: string; sub: string }) {
  return (
    <Wrap id={id} title={title} sub={sub}>
      <div className="grid gap-6 md:grid-cols-2">{projects.filter((p) => p.kind === kind).map((p) => (
        <motion.div key={p.slug} initial={{ opacity: 0, rotateX: 25, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true }} style={{ transformPerspective: 900 }}>
          <Tilt className="h-full"><Link href={`/projects/${p.slug}`} className="flex h-full flex-col p-5">
            <h3 className="text-xl font-bold text-blue">{p.name}</h3><p className="mt-1 text-sm">{p.tagline}</p><p className="mt-3 flex-1 text-sm text-mute">{p.description}</p>
            <div className="my-4 flex flex-wrap gap-2">{p.tools.slice(0, 6).map((t) => <Tool key={t} id={t} showLabel={false} />)}</div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-green">Open repo <FaArrowRight /></span></Link></Tilt>
        </motion.div>))}</div></Wrap>);
}
export const Websites3D = () => <Grid kind="website" id="websites" title="Websites" sub="Live sites for clients and companies" />;
export const Apps3D = () => <Grid kind="app" id="apps" title="Apps" sub="Mobile apps built with React Native" />;

export function Games3D() {
  return (
    <Wrap id="games" title="Games" sub="Download links, screenshots and gameplay videos">
      <div className="grid gap-6 md:grid-cols-2">{games.map((g) => (
        <Tilt key={g.slug} className="p-5"><h3 className="text-xl font-bold">{g.name}</h3><p className="mb-3 text-sm text-mute">{g.description} · {g.platform}</p>
          <Media video={g.video} images={g.images} label={g.name} />
          <div className="mt-4 flex flex-wrap gap-2">{g.downloads.map((d) => (<a key={d.label} href={d.href} className="inline-flex items-center gap-2 rounded-md bg-green px-3 py-1.5 text-sm font-semibold text-black hover:brightness-110"><FaDownload />{d.label}</a>))}</div></Tilt>))}</div></Wrap>);
}

export function Experience3D() {
  return (
    <Wrap id="experience" title="Experience">
      <div className="relative mx-auto max-w-3xl space-y-8">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-blue via-amber to-transparent md:left-1/2" />
        {experience.map((e, i) => (
          <motion.div key={e.role} initial={{ opacity: 0, rotateY: i % 2 ? 40 : -40, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, rotateY: 0, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 80, damping: 15 }}
            style={{ transformPerspective: 1000 }} className={`relative pl-10 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-8" : "md:pr-8"}`}>
            <span className={`absolute left-[11px] top-6 h-3 w-3 rounded-full bg-green ring-4 ring-bg ${i % 2 ? "md:-left-1.5" : "md:left-auto md:-right-1.5"}`} />
            <Tilt className="p-5"><h3 className="font-semibold">{e.role}</h3><p className="text-sm text-blue">{e.org} · {e.when}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mute">{e.points.map((x) => <li key={x}>{x}</li>)}</ul></Tilt>
          </motion.div>))}</div></Wrap>);
}

function Flip({ name, note }: { name: string; note: string }) {
  const [f, setF] = useState(false);
  return (
    <div style={{ perspective: 900 }} className="h-44 cursor-pointer" onMouseEnter={() => setF(true)} onMouseLeave={() => setF(false)} onClick={() => setF((v) => !v)}>
      <motion.div animate={{ rotateY: f ? 180 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 14 }} style={{ transformStyle: "preserve-3d" }} className="relative h-full">
        <div className="absolute inset-0 grid place-items-center rounded-2xl border border-line bg-panel p-4 text-center text-lg font-bold text-blue" style={{ backfaceVisibility: "hidden" }}>{name}</div>
        <div className="absolute inset-0 grid place-items-center rounded-2xl border border-blue/50 bg-gradient-to-br from-blue/20 to-amber/20 p-4 text-center text-sm" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>{note}</div>
      </motion.div></div>);
}
export function AI3D() {
  return (<Wrap id="ai" title="AI skills" sub="Hover or tap a card to flip it"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{aiSkills.map((s) => <Flip key={s.name} name={s.name} note={s.note} />)}</div></Wrap>);
}

export function Focus3D() {
  return (
    <Wrap id="focus" title="Other focus">
      <div className="grid gap-5 sm:grid-cols-2">{focus.map((f) => (<Tilt key={f.title} className="p-5"><h3 className="font-semibold text-amber">{f.title}</h3><p className="mt-1 text-sm text-mute">{f.text}</p></Tilt>))}</div>
      <h3 className="mb-3 mt-10 font-semibold">Certificates</h3>
      <ul className="grid gap-2 text-sm sm:grid-cols-2">{certificates.map((c) => <li key={c} className="flex gap-2 rounded-lg border border-line bg-panel/70 p-3"><FaCircleCheck className="mt-0.5 shrink-0 text-green" />{c}</li>)}</ul></Wrap>);
}

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  return (<Tilt className="p-5 text-center"><div ref={ref}><motion.div className="text-4xl font-bold text-green" initial={{ opacity: 0, scale: 0.5 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ type: "spring" }}>{inView ? to : 0}+</motion.div><p className="text-sm text-mute">{label}</p></div></Tilt>);
}
export function Proof3D() {
  const live = projects.filter((p) => p.live);
  return (
    <Wrap id="proof" title="Proof of work" sub="Shipped work you can open right now">
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4"><Counter to={live.length} label="Live websites" /><Counter to={projects.length} label="Projects built" /><Counter to={2} label="Mobile apps" /><Counter to={6} label="Certificates" /></div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{live.map((p) => (
        <Tilt key={p.slug}><a href={p.live} target="_blank" rel="noopener noreferrer" className="block p-5">
          <span className="relative mb-3 flex h-2.5 w-2.5"><span className="absolute h-full w-full animate-ping rounded-full bg-green opacity-60" /><span className="relative h-2.5 w-2.5 rounded-full bg-green" /></span>
          <p className="flex items-center gap-2 font-semibold">{p.name}<FaArrowUpRightFromSquare className="text-xs text-mute" /></p>{p.client && <p className="text-xs text-mute">{p.client}</p>}<p className="mt-2 truncate text-sm text-blue">{p.live}</p></a></Tilt>))}</div>
      <h3 className="mb-3 mt-10 font-semibold">GitHub contributions</h3>
      <div className="overflow-x-auto rounded-2xl border border-line bg-panel/80 p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://ghchart.rshah.org/a3e635/Deepaksenhacker" alt="GitHub contribution chart for Deepaksenhacker" className="min-w-[640px]" /></div></Wrap>);
}

export function Contact3D() {
  return (
    <Wrap id="contact" title="Let's work together">
      <Tilt className="p-8 text-center" max={6}>
        <p className="mx-auto max-w-xl text-mute">Need a website, a mobile app or a full-stack product? Send me a message.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">{socials.map((s) => { const I = socialIcon[s.key]; return (
          <motion.a key={s.key} whileHover={{ y: -5, rotateX: -12 }} whileTap={{ scale: 0.95 }} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg px-4 py-2.5 text-sm font-medium hover:border-blue/60"><I />{s.label}</motion.a>); })}</div>
        <p className="mt-5 text-sm text-mute">{profile.email} · {profile.phone}</p>
        <a href="/Deepak_Sen_Resume.docx" download className="mt-5 inline-flex items-center gap-2 rounded-md bg-green px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"><FaDownload />Download resume</a>
      </Tilt></Wrap>);
}
