"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { FaBookBookmark, FaDownload, FaArrowUpRightFromSquare, FaCircleCheck, FaGamepad, FaMobileScreen, FaGlobe } from "react-icons/fa6";
import { projects, games, toolGroups, aiSkills, experience, focus, certificates, profile, socials, type Project } from "@/lib/data";
import { Tool, toolMeta, socialIcon } from "./icons";
import { Media } from "./Media";

function H({ id, children, sub }: { id: string; children: ReactNode; sub?: string }) {
  return (<div id={id} className="scroll-mt-6 border-b border-line pb-2 pt-10"><h2 className="flex items-center gap-2 text-xl font-semibold">{children}</h2>{sub && <p className="mt-1 text-sm text-mute">{sub}</p>}</div>);
}

const code = [
  ["const ", "deepak", " = {"], ["  role: ", '"MERN & Full Stack Developer"', ","], ["  location: ", '"Pali, Rajasthan, India"', ","],
  ["  building: ", '["DocSaver Plus", "Pulse Chat", "Client websites"]', ","], ["  stack: ", '["Next.js", "React Native", "Node.js", "PostgreSQL", "MongoDB"]', ","],
  ["  learning: ", '["System design", "AWS", "AI agents"]', ","], ["  openToWork: ", "true", ","], ["};", "", ""],
];
export function About() {
  return (<section>
    <H id="about">About me</H>
    <div className="mt-5 grid gap-5 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-lg border border-line bg-panel p-4 font-mono text-[13px] leading-6">
        {code.map((l, i) => (<motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.18 }}>
          <span className="text-[#ff7b72]">{l[0]}</span><span className="text-blue">{l[1]}</span><span className="text-mute">{l[2]}</span></motion.div>))}
        <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.9 }} className="inline-block h-4 w-2 translate-y-0.5 bg-green" />
      </div>
      <div className="rounded-lg border border-line bg-panel p-4 text-[15px] leading-relaxed text-mute">
        I build secure, scalable web and mobile products. Strong in Next.js, React and Node.js with SQL (Prisma) and NoSQL (MongoDB). I like shipping real things: live client sites, a document-reminder SaaS and a React Native chat app.</div>
    </div></section>);
}

export function Tools() {
  const all = Object.keys(toolMeta); const loop = [...all, ...all];
  return (<section>
    <H id="tools" sub="Technologies I use and what I know">Tech stack and tools</H>
    <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee flex w-max gap-3">{loop.map((k, i) => <Tool key={k + i} id={k} />)}</div></div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {toolGroups.map((g) => (<div key={g.title} className="rounded-lg border border-line bg-panel p-4">
        <h3 className="mb-3 text-sm font-semibold text-mute">{g.title}</h3><div className="flex flex-wrap gap-2">{g.items.map((t) => <Tool key={t} id={t} />)}</div></div>))}
    </div></section>);
}

export function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (<motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: (i % 2) * 0.08 }}
    whileHover={{ y: -4 }} className="group rounded-lg border border-line bg-panel p-4 transition-colors hover:border-blue/60">
    <Link href={`/projects/${p.slug}`} className="flex h-full flex-col">
      <div className="flex items-center gap-2 text-blue"><FaBookBookmark className="text-mute" /><span className="font-semibold group-hover:underline">{p.name}</span>
        <span className="ml-auto rounded-full border border-line px-2 text-xs text-mute">{p.live ? "Live" : "Public"}</span></div>
      <p className="mt-2 flex-1 text-sm text-mute">{p.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">{p.tools.slice(0, 5).map((t) => <Tool key={t} id={t} showLabel={false} />)}</div>
      <p className="mt-3 text-xs text-mute">{p.kind === "app" ? "Mobile app" : "Website"} · {p.year}</p>
    </Link></motion.div>);
}

export function Projects({ kind, id, title, icon }: { kind: "website" | "app"; id: string; title: string; icon: ReactNode }) {
  const list = projects.filter((p) => p.kind === kind);
  return (<section><H id={id} sub="Open a project to see it like a GitHub repository">{icon}{title}</H>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{list.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div></section>);
}
export const Websites = () => <Projects kind="website" id="websites" title="Websites" icon={<FaGlobe className="text-blue" />} />;
export const Apps = () => <Projects kind="app" id="apps" title="Apps" icon={<FaMobileScreen className="text-blue" />} />;

export function Games() {
  return (<section><H id="games" sub="Downloads, screenshots and gameplay videos"><FaGamepad className="text-blue" />Games</H>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {games.map((g) => (<div key={g.slug} className="rounded-lg border border-line bg-panel p-4">
        <h3 className="font-semibold">{g.name}</h3><p className="mb-3 text-sm text-mute">{g.description} · {g.platform}</p>
        <Media video={g.video} images={g.images} label={g.name} />
        <div className="mt-3 flex flex-wrap gap-2">{g.downloads.map((d) => (
          <a key={d.label} href={d.href} className="inline-flex items-center gap-2 rounded-md bg-green px-3 py-1.5 text-sm font-semibold text-black transition hover:brightness-110"><FaDownload />{d.label}</a>))}</div></div>))}
    </div></section>);
}

export function Experience() {
  return (<section><H id="experience">Experience</H>
    <div className="mt-5 space-y-5 border-l border-line pl-6">
      {experience.map((e) => (<motion.div key={e.role} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
        <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-green ring-4 ring-bg" />
        <h3 className="font-semibold">{e.role}</h3><p className="text-sm text-mute">{e.org} · {e.when}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mute">{e.points.map((x) => <li key={x}>{x}</li>)}</ul></motion.div>))}</div></section>);
}

export function AI() {
  return (<section><H id="ai" sub="How I use AI to build better and faster">AI skills</H>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">{aiSkills.map((s, i) => (
      <motion.div key={s.name} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-lg border border-line bg-panel p-4">
        <h3 className="font-semibold text-blue">{s.name}</h3><p className="mt-1 text-sm text-mute">{s.note}</p></motion.div>))}</div></section>);
}

export function Focus() {
  return (<section><H id="focus">Other focus</H>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">{focus.map((f) => (<div key={f.title} className="rounded-lg border border-line bg-panel p-4"><h3 className="font-semibold">{f.title}</h3><p className="mt-1 text-sm text-mute">{f.text}</p></div>))}</div>
    <h3 className="mb-2 mt-6 text-sm font-semibold text-mute">Certificates</h3>
    <ul className="space-y-1.5 text-sm">{certificates.map((c) => <li key={c} className="flex gap-2"><FaCircleCheck className="mt-1 shrink-0 text-green" />{c}</li>)}</ul></section>);
}

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  return (<div ref={ref} className="rounded-lg border border-line bg-panel p-4 text-center">
    <motion.div className="text-3xl font-bold text-green" initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}>{inView ? to : 0}+</motion.div>
    <p className="text-sm text-mute">{label}</p></div>);
}
export function Proof() {
  const live = projects.filter((p) => p.live);
  return (<section><H id="proof" sub="Shipped work you can open right now">Proof of work</H>
    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Counter to={live.length} label="Live websites" /><Counter to={projects.length} label="Projects built" /><Counter to={2} label="Mobile apps" /><Counter to={6} label="Certificates" /></div>
    <div className="mt-5 space-y-3">{live.map((p) => (
      <a key={p.slug} href={p.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg border border-line bg-panel p-4 transition hover:border-green/60">
        <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green" /></span>
        <div className="min-w-0 flex-1"><p className="font-semibold">{p.name}{p.client ? <span className="ml-2 text-xs font-normal text-mute">{p.client}</span> : null}</p><p className="truncate text-sm text-mute">{p.live}</p></div>
        <FaArrowUpRightFromSquare className="text-mute" /></a>))}</div>
    <h3 className="mb-2 mt-6 text-sm font-semibold text-mute">GitHub contributions</h3>
    <div className="overflow-x-auto rounded-lg border border-line bg-panel p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://ghchart.rshah.org/3fb950/Deepaksenhacker" alt="GitHub contribution chart for Deepaksenhacker" className="min-w-[640px]" /></div></section>);
}

export function Contact() {
  return (<section><H id="contact">Connect with me</H>
    <div className="mt-5 flex flex-wrap gap-3">{socials.map((s) => { const I = socialIcon[s.key]; return (
      <motion.a key={s.key} whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium hover:border-blue/60"><I />{s.label}</motion.a>); })}</div>
    <p className="mt-4 text-sm text-mute">{profile.email} · {profile.phone}</p>
    <a href="/Deepak_Sen_Resume.docx" download className="mt-4 inline-flex items-center gap-2 rounded-md bg-green px-4 py-2 text-sm font-semibold text-black hover:brightness-110"><FaDownload />Download resume</a></section>);
}
