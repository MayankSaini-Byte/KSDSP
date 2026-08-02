import RevealOnScroll from '../components/RevealOnScroll'

export default function Journey() {
  const events = [
    {
      year: "2022 — Present",
      title: "Subject Matter Expert — Data Science",
      org: "Scaler",
      desc: "Architecting and delivering comprehensive data science curriculum. Mentoring engineering talent and bridging the gap between theoretical statistics and production-grade machine learning.",
      tags: ["Python", "Machine Learning", "Curriculum Design", "Mentorship"]
    },
    {
      year: "2018 — 2022",
      title: "B.Tech, Metallurgical & Materials Eng.",
      org: "Indian Institute of Technology, Madras (IITM)",
      desc: "Developed a rigorous analytical foundation. Transitioned structural analysis methodologies into data structures and algorithmic thinking.",
      tags: ["Analytics", "Research", "Systems Thinking"]
    }
  ]

  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-20">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ Chronology ]
          </p>
          <h1 className="font-display text-[4rem] leading-none font-bold tracking-tighter uppercase text-on-surface">
            Journey<span className="cursor-blink font-light text-primary"></span>
          </h1>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
          
          {/* Timeline Column */}
          <div className="lg:col-span-8 relative">
            {/* Continuous Line */}
            <div className="absolute left-[7px] md:left-[19px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-primary via-on-surface/10 to-transparent"></div>

            <div className="space-y-16">
              {events.map((event, index) => (
                <RevealOnScroll key={index} className="relative pl-10 md:pl-16 group" delay={index * 0.1}>
                  {/* Node */}
                  <div className="absolute left-0 md:left-3 top-2 w-4 h-4 rounded-full bg-surface border-2 border-primary z-10 group-hover:scale-150 transition-transform duration-300"></div>
                  <div className="absolute left-[6px] md:left-[18px] top-4 w-12 h-[1px] bg-primary/30 z-0"></div>

                  <div className="font-meta-code text-sm text-primary mb-2 font-bold">{event.year}</div>
                  <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">{event.title}</h3>
                  <div className="font-meta-code text-sm uppercase tracking-widest text-on-surface-variant mb-4">{event.org}</div>
                  
                  <p className="font-body-md text-on-surface-variant leading-relaxed mb-6 max-w-2xl">
                    {event.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag, tIndex) => (
                      <span key={tIndex} className="font-meta-code text-[11px] px-3 py-1 bg-surface-container-high rounded-full border border-on-surface/10 text-on-surface-variant">
                        {tag}
                      </span>
                    ))}
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Stats/Indicators Column */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <RevealOnScroll delay={0.2} className="glass-panel p-6 rounded-2xl border border-on-surface/5">
                <div className="font-meta-code text-xs uppercase tracking-widest text-on-surface-variant mb-4 flex justify-between items-center">
                  <span>Trajectory Status</span>
                  <span className="flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                </div>
                <div className="h-[2px] w-full bg-surface-variant rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-primary w-3/4 rounded-full"></div>
                </div>
                <div className="font-meta-code text-[10px] text-on-surface-variant text-right">Optimal phase alignment</div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.3} className="glass-panel p-6 rounded-2xl border border-on-surface/5 flex items-center gap-4">
                <span className="material-symbols-outlined text-4xl text-primary opacity-50">data_exploration</span>
                <div>
                  <div className="font-display font-bold text-xl text-on-surface">Data Obsessed</div>
                  <div className="font-meta-code text-xs text-on-surface-variant">Core directive</div>
                </div>
              </RevealOnScroll>
              
              <RevealOnScroll delay={0.4} className="glass-panel p-6 rounded-2xl border border-on-surface/5 flex items-center gap-4">
                <span className="material-symbols-outlined text-4xl text-primary opacity-50">architecture</span>
                <div>
                  <div className="font-display font-bold text-xl text-on-surface">System Architect</div>
                  <div className="font-meta-code text-xs text-on-surface-variant">Structural approach</div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
