import { MagneticLink } from "@/components/primitives/MagneticLink";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-ink/10 bg-ink text-paper"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-16">
        <p className="mb-4 font-mono text-xs tracking-widest text-paper/50 uppercase">
          [ Let&apos;s talk data. Or cricket. Preferably both. ]
        </p>
        <h2 className="mb-6 font-display text-5xl leading-[0.95] font-bold tracking-tight uppercase md:text-7xl">
          Still <span className="text-energy">curious?</span>
        </h2>
        <p className="mb-12 max-w-xl font-body text-lg text-paper/70">
          If you&apos;re working on something involving data, ML, education, or sports, I&apos;d
          love to hear about it.
        </p>

        <div className="flex flex-wrap gap-4 font-mono text-sm tracking-widest uppercase">
          <MagneticLink
            href={`mailto:${site.email}`}
            className="rounded-full border border-paper/20 px-6 py-3 transition-colors hover:border-energy hover:bg-energy hover:text-ink"
          >
            Email
          </MagneticLink>
          <MagneticLink
            href={site.linkedin}
            external
            className="rounded-full border border-paper/20 px-6 py-3 transition-colors hover:border-data hover:bg-data"
          >
            LinkedIn
          </MagneticLink>
          <MagneticLink
            href={site.github}
            external
            className="rounded-full border border-paper/20 px-6 py-3 transition-colors hover:border-ball hover:bg-ball"
          >
            GitHub
          </MagneticLink>
        </div>

        <div className="mt-20 border-t border-paper/10 pt-8 font-mono text-[11px] tracking-widest text-paper/60 uppercase">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <span>{site.name}</span>
            <span className="max-w-xl">
              Built with Next.js, caffeine, Stack Overflow tabs I definitely closed, and an
              unreasonable amount of cricket in the background.
            </span>
          </div>
          <p className="mt-6 text-paper/40">
            No models were overfit during the making of this portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
