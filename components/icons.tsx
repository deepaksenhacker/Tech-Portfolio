import type { IconType } from "react-icons";
import { SiReact, SiNextdotjs, SiJavascript, SiHtml5, SiTailwindcss, SiFramer, SiRedux, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb, SiPrisma, SiGit, SiGithub, SiPostman, SiVercel, SiPython, SiUnity, SiYoutube, SiGmail } from "react-icons/si";
import { FaAws, FaJava, FaCss3, FaLinkedin, FaPhone } from "react-icons/fa6";

export const toolMeta: Record<string, { label: string; Icon: IconType; color: string }> = {
  react: { label: "React", Icon: SiReact, color: "#61DAFB" },
  reactnative: { label: "React Native", Icon: SiReact, color: "#8B7CFF" },
  nextjs: { label: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  html: { label: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  css: { label: "CSS3", Icon: FaCss3, color: "#1572B6" },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  framer: { label: "Framer Motion", Icon: SiFramer, color: "#FF4DCF" },
  redux: { label: "Redux Toolkit", Icon: SiRedux, color: "#A67BFF" },
  nodejs: { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  express: { label: "Express", Icon: SiExpress, color: "#CCCCCC" },
  postgresql: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4F8FC9" },
  mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  prisma: { label: "Prisma", Icon: SiPrisma, color: "#5A67D8" },
  git: { label: "Git", Icon: SiGit, color: "#F05032" },
  github: { label: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
  postman: { label: "Postman", Icon: SiPostman, color: "#FF6C37" },
  vercel: { label: "Vercel", Icon: SiVercel, color: "#FFFFFF" },
  aws: { label: "AWS EC2", Icon: FaAws, color: "#FF9900" },
  java: { label: "Java", Icon: FaJava, color: "#ED8B00" },
  python: { label: "Python", Icon: SiPython, color: "#FFD43B" },
  unity: { label: "Unity", Icon: SiUnity, color: "#FFFFFF" },
};
export const socialIcon: Record<string, IconType> = { github: SiGithub, linkedin: FaLinkedin, youtube: SiYoutube, mail: SiGmail, phone: FaPhone };

export function Tool({ id, showLabel = true }: { id: string; showLabel?: boolean }) {
  const m = toolMeta[id]; if (!m) return null;
  return (<span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-sm" title={m.label}>
    <m.Icon style={{ color: m.color }} className="text-lg" aria-hidden />{showLabel && m.label}</span>);
}
