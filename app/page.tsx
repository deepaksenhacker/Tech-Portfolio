import { Sidebar } from "@/components/Sidebar";
import { About, Tools, Websites, Apps, Games, Experience, AI, Focus, Proof, Contact } from "@/components/Sections";
export default function Home() {
  return (
    <div className="glow min-h-screen">
      <nav className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-4 py-3 text-sm text-mute">
          {["about","tools","websites","apps","games","experience","ai","focus","proof","contact"].map((s) => <a key={s} href={`#${s}`} className="whitespace-nowrap capitalize hover:text-ink">{s === "ai" ? "AI skills" : s === "proof" ? "Proof of work" : s}</a>)}
        </div></nav>
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[296px_1fr]">
        <Sidebar />
        <div className="min-w-0 space-y-4 pb-20"><About /><Tools /><Websites /><Apps /><Games /><Experience /><AI /><Focus /><Proof /><Contact /></div>
      </main></div>);
}
