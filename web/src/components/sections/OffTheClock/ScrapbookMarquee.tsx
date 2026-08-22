import Image from "next/image";
import { scrapbook } from "@/content/scrapbook";

export function ScrapbookMarquee() {
  return (
    <div className="relative w-full overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div className="group flex w-max items-end gap-8 animate-[marquee_50s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((set) => (
          <div key={set} className="flex items-end gap-8 pr-8" aria-hidden={set === 1}>
            {scrapbook.map((item, i) => (
              <figure
                key={i}
                style={{ transform: `rotate(${item.rotate}deg)` }}
                className="relative w-fit shrink-0 rounded-sm border border-ink/10 bg-cream p-3 shadow-md transition-transform duration-200 hover:z-10 hover:rotate-0! hover:scale-105"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 -rotate-2 bg-energy/40"
                />
                <Image
                  src={item.src}
                  alt={item.caption}
                  width={item.width}
                  height={item.height}
                  sizes="280px"
                  className="h-56 w-auto bg-mist object-cover"
                />
                <figcaption className="mt-3 max-w-56 font-mono text-[11px] text-ink-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
