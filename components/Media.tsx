"use client";
import { FaPlay } from "react-icons/fa6";
export function Media({ video, images = [], label }: { video?: string; images?: string[]; label: string }) {
  return (
    <div className="space-y-3">
      {video ? <video src={video} controls playsInline className="w-full rounded-lg border border-line bg-black" />
        : <div className="glow grid aspect-video place-items-center rounded-lg border border-dashed border-line bg-panel text-mute">
            <div className="text-center"><FaPlay className="mx-auto mb-2 text-3xl text-blue" /><p className="text-sm">Demo video for {label}: add an .mp4 in <code>public/media</code></p></div></div>}
      {images.length > 0 && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((s) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={s} src={s} alt={`${label} screenshot`} className="rounded-lg border border-line" />)}</div>}
    </div>);
}
