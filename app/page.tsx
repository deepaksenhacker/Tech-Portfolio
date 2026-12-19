import { Hero3D } from "@/components/Hero3D";
import { Carousel3D } from "@/components/Carousel3D";
import { Space3D } from "@/components/Space3D";
import { About3D, Tools3D, Websites3D, Apps3D, Games3D, Experience3D, AI3D, Focus3D, Proof3D, Contact3D } from "@/components/Sections3D";

const links = [["home", "Home"], ["work", "3D work"], ["about", "About"], ["tools", "Tools"], ["websites", "Websites"], ["apps", "Apps"], ["games", "Games"], ["experience", "Experience"], ["ai", "AI skills"], ["focus", "Focus"], ["proof", "Proof of work"], ["contact", "Contact"]];
export default function Home() {
  return (
    <div className="relative">
      <Space3D />
      <div className="relative z-10">
        <nav className="sticky top-0 z-30 h-[49px] border-b border-line bg-bg/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-4 py-3 text-sm text-mute">
            {links.map(([id, t]) => <a key={id} href={`#${id}`} className="whitespace-nowrap hover:text-ink">{t}</a>)}
          </div></nav>
        <Hero3D /><Carousel3D />
        <About3D /><Tools3D /><Websites3D /><Apps3D /><Games3D /><Experience3D /><AI3D /><Focus3D /><Proof3D /><Contact3D />
      </div></div>);
}
