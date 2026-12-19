import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Deepak Sen — Full Stack Developer",
  description: "MERN / Next.js / React Native developer from Pali, Rajasthan. Projects, apps, websites, games and proof of work.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>);
}
