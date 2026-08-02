import RevealOnScroll from '../components/RevealOnScroll'

export default function About() {
  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-16">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ System.Biography ]
          </p>
          <h1 className="font-display text-[4rem] leading-none font-bold tracking-tighter uppercase view-transition-name-hero text-on-surface">
            Profile_
          </h1>
        </RevealOnScroll>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative">
          
          {/* Main Column */}
          <div className="lg:col-span-7 space-y-12">
            
            <RevealOnScroll className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-on-surface prose-p:font-body-md prose-p:text-on-surface-variant prose-p:leading-relaxed prose-strong:text-on-surface">
              <p className="text-2xl text-on-surface font-headline-md font-medium leading-snug mb-8">
                I operate at the intersection of raw data and strategic narrative. 
                With a foundation built at IIT Madras and refined at Scaler, I engineer 
                systems that extract clarity from chaos.
              </p>
              
              <p>
                My journey into data science wasn't accidental—it was a deliberate pivot driven by the realization that <strong>data is the most potent raw material</strong> of the 21st century. Before mastering machine learning pipelines, I spent years dissecting physical materials in metallurgical engineering. That same rigorous, analytical mindset now drives my approach to algorithms and architectures.
              </p>

              <p>
                As a Subject Matter Expert at Scaler, I don't just build models; I deconstruct complex concepts into digestible insights for the next generation of engineers. I believe in writing code that is not only mathematically sound but also fundamentally understandable.
              </p>

              <p>
                When I'm not training models or optimizing queries, you can usually find me analyzing cricket statistics with entirely too much intensity, or exploring the finer points of data philosophy.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div className="glass-panel p-8 rounded-2xl border-l-4 border-l-primary custom-border relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-700 group-hover:scale-150"></div>
                <h3 className="font-meta-code text-label-caps uppercase tracking-widest text-primary mb-3">Current Focus</h3>
                <p className="font-body-md text-on-surface-variant m-0 relative z-10">
                  Scaling educational impact through data-driven curriculum design while researching optimized architectures for NLP and predictive modeling.
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Sidebar / Meta Column */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 space-y-8">
              
              <RevealOnScroll className="relative group" delay={0.1}>
                {/* Image Frame */}
                <div className="absolute -inset-2 border-2 border-on-surface/5 rounded-3xl transform rotate-3 transition-transform duration-500 group-hover:rotate-1"></div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl custom-border bg-surface-container-high">
                  <div className="absolute inset-0 flex items-center justify-center font-meta-code text-on-surface-variant/50">
                    [ IMG_PROFILE_MISSING ]
                  </div>
                  {/* <img src="assets/profile.jpg" alt="Kshitij Maheshwari" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 relative z-10" /> */}
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 font-meta-code text-[10px] text-surface bg-on-surface/80 px-2 py-1 rounded backdrop-blur-md z-20">
                    REC
                  </div>
                  <div className="absolute top-5 left-14 w-2 h-2 rounded-full bg-error animate-pulse z-20"></div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll className="grid grid-cols-2 gap-4" delay={0.3}>
                <div className="glass-panel p-5 rounded-xl custom-border hover-trigger cursor-default">
                  <div className="font-meta-code text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Education</div>
                  <div className="font-headline-md font-bold text-on-surface leading-tight hover-target transition-transform">IIT<br/>Madras</div>
                </div>
                <div className="glass-panel p-5 rounded-xl custom-border hover-trigger cursor-default">
                  <div className="font-meta-code text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Affiliation</div>
                  <div className="font-headline-md font-bold text-on-surface leading-tight hover-target transition-transform">Scaler</div>
                </div>
                <div className="glass-panel p-5 rounded-xl custom-border hover-trigger cursor-default">
                  <div className="font-meta-code text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Core Stack</div>
                  <div className="font-headline-md font-bold text-on-surface leading-tight hover-target transition-transform">Python<br/>SQL, ML</div>
                </div>
                <div className="glass-panel p-5 rounded-xl custom-border hover-trigger cursor-default">
                  <div className="font-meta-code text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Location</div>
                  <div className="font-headline-md font-bold text-on-surface leading-tight hover-target transition-transform">India<br/>(IST)</div>
                </div>
              </RevealOnScroll>

            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
