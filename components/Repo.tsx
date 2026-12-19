"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaFolder, FaFileLines, FaBookBookmark, FaArrowUpRightFromSquare, FaDownload, FaArrowLeft, FaCodeBranch, FaStar } from "react-icons/fa6";
import type { Project } from "@/lib/data";
import { Tool } from "./icons";
import { Media } from "./Media";

const tabs = ["README", "Demo", "Tech stack"] as const;
export function Repo({ p }: { p: Project }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("README");
  const files = [["app", true], ["components", true], ["lib", true], ["prisma", false], ["package.json", false], ["README.md", false]] as const;
  return (
    <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 110, damping: 18 }} className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/" className="mb-4 inline-flex items-center gap-2 text-sm text-mute hover:text-blue"><FaArrowLeft />Back to profile</Link>
      <div className="flex flex-wrap items-center gap-3">
        <FaBookBookmark className="text-mute" />
        <h1 className="text-xl"><span className="text-blue">Deepaksenhacker</span> / <span className="font-semibold">{p.slug}</span></h1>
        <span className="rounded-full border border-line px-2 text-xs text-mute">Public</span>
        <span className="ml-auto flex gap-2 text-sm text-mute"><span className="flex items-center gap-1 rounded-md border border-line px-2 py-1"><FaStar />Star</span><span className="flex items-center gap-1 rounded-md border border-line px-2 py-1"><FaCodeBranch />Fork</span></span>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-lg border border-line">
            <div className="flex items-center gap-3 border-b border-line bg-panel px-4 py-2 text-sm"><span className="font-semibold">{p.name}</span><span className="text-mute">{p.tagline}</span></div>
            {files.map(([f, dir], i) => (<motion.div key={f} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }} className="flex items-center gap-3 border-b border-line px-4 py-2 text-sm last:border-0">
              {dir ? <FaFolder className="text-blue" /> : <FaFileLines className="text-mute" />}<span>{f}</span><span className="ml-auto text-xs text-mute">{p.year}</span></motion.div>))}
          </div>
          <div className="mt-6 overflow-hidden rounded-lg border border-line">
            <div className="flex gap-1 border-b border-line bg-panel px-2">{tabs.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`relative px-3 py-2.5 text-sm ${tab === t ? "font-semibold" : "text-mute"}`}>{t}
                {tab === t && <motion.span layoutId="tab" className="absolute inset-x-2 bottom-0 h-0.5 bg-amber" />}</button>))}</div>
            <AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5 p-5">
              {tab === "README" && (<>
                <h2 className="text-2xl font-semibold">{p.name}</h2>
                <div><h3 className="mb-1 font-semibold text-amber">The problem</h3><p className="text-mute">{p.problem}</p></div>
                <div><h3 className="mb-1 font-semibold text-green">How I solved it</h3><p className="text-mute">{p.solution}</p></div>
                <div><h3 className="mb-1 font-semibold">Features</h3><ul className="list-disc space-y-1 pl-5 text-mute">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div></>)}
              {tab === "Demo" && <Media video={p.video} images={p.images} label={p.name} />}
              {tab === "Tech stack" && <div className="flex flex-wrap gap-2">{p.tools.map((t) => <Tool key={t} id={t} />)}</div>}
            </motion.div></AnimatePresence>
          </div>
        </div>
        <aside className="space-y-4">
          <div><h3 className="font-semibold">About</h3><p className="mt-1 text-sm text-mute">{p.description}</p></div>
          <div className="flex flex-col gap-2">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-green px-3 py-2 text-sm font-semibold text-black hover:brightness-110"><FaArrowUpRightFromSquare />Visit live site</a>}
            {p.download && <a href={p.download} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-green px-3 py-2 text-sm font-semibold text-black hover:brightness-110"><FaDownload />Download app</a>}</div>
          <div><h3 className="mb-2 font-semibold">Languages and tools</h3><div className="flex flex-wrap gap-2">{p.tools.map((t) => <Tool key={t} id={t} showLabel={false} />)}</div></div>
          {p.client && <p className="text-sm text-mute">Delivered for: {p.client}</p>}
        </aside>
      </div></motion.div>);
}
