import RevealOnScroll from '../components/RevealOnScroll'

export default function Home() {
  return (
    <main className="relative z-10 pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <RevealOnScroll className="z-10">
            <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-primary"></span>
              [ Authored by KM ]
            </p>
            <h1 className="font-display text-[2.8rem] md:text-[3.8rem] leading-[0.92] font-bold tracking-tighter uppercase mb-5 view-transition-name-hero text-on-surface">
              Kshitij<br />Maheshwari
            </h1>
            <div className="border-l-2 border-primary/30 pl-5 mb-6">
              <h2 className="font-headline-md text-[1.2rem] text-on-surface mb-3 tracking-tight font-medium">
                Data Scientist &amp; Subject Matter Expert
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Obsessed with data and driven by curiosity — thriving on exploring the hidden stories data tells through scalable architecture and rigorous statistical modeling.
              </p>
            </div>
            <button className="bg-on-surface text-surface font-meta-code px-8 py-3 rounded-full hover:bg-primary transition-colors duration-300 uppercase tracking-wider text-sm flex items-center gap-3">
              Initiate Sequence
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </RevealOnScroll>

          <RevealOnScroll className="hidden lg:block" delay={0.4}>
            {/* Cricket Stadium Panel */}
            <div className="max-w-[230px] mx-auto w-full aspect-[3/4] rounded-full border border-on-surface/10 glass-panel relative overflow-hidden" style={{ background: 'rgba(20,40,20,0.07)' }}>
              
              {/* Radial field glow */}
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(34,85,34,0.13) 0%, transparent 80%)' }}></div>
              
              {/* Cricket Pitch SVG */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" style={{ pointerEvents: 'none' }}>
                <ellipse cx="150" cy="200" rx="138" ry="183" fill="rgba(34,90,30,0.10)" stroke="rgba(34,90,30,0.25)" strokeWidth="1"/>
                <ellipse cx="150" cy="200" rx="82" ry="108" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="5,4"/>
                <rect x="139" y="132" width="22" height="136" rx="2" fill="rgba(190,155,90,0.55)" stroke="rgba(210,175,110,0.6)" strokeWidth="0.8"/>
                <line x1="132" y1="155" x2="168" y2="155" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2"/>
                <line x1="132" y1="245" x2="168" y2="245" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2"/>
                <line x1="146" y1="143" x2="146" y2="155" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="150" y1="142" x2="150" y2="155" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="154" y1="143" x2="154" y2="155" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="144" y1="143" x2="156" y2="143" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round"/>
                <line x1="146" y1="245" x2="146" y2="257" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="150" y1="245" x2="150" y2="258" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="154" y1="245" x2="154" y2="257" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="144" y1="257" x2="156" y2="257" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round"/>
                <circle cx="150" cy="197" r="5" fill="#cc2200" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5"/>
                <path d="M147.5,197 Q150,193 152.5,197" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.7"/>
                <path d="M147.5,197 Q150,201 152.5,197" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.7"/>
              </svg>

              {/* Player Badges */}
              <div className="absolute animate-bounce-subtle" style={{ top: '5%', left: '50%', transform: 'translateX(-50%)', animationDelay: '0s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#FF6F00', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(255,111,0,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/tensorflow/ffffff" width="15" height="15" alt="TF" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ top: '19%', right: '7%', animationDelay: '0.35s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#EE4C2C', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(238,76,44,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/pytorch/ffffff" width="15" height="15" alt="PT" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ top: '45%', right: '4%', animationDelay: '0.7s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#013243', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(1,50,67,0.5)', border: '1.5px solid rgba(77,171,207,0.35)' }}>
                  <img src="https://cdn.simpleicons.org/numpy/4DABCF" width="15" height="15" alt="NP" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ bottom: '19%', right: '7%', animationDelay: '1.05s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#150458', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(21,4,88,0.5)', border: '1.5px solid rgba(231,4,136,0.35)' }}>
                  <img src="https://cdn.simpleicons.org/pandas/E70488" width="15" height="15" alt="PD" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ bottom: '5%', left: '50%', transform: 'translateX(-50%)', animationDelay: '1.4s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F7931E', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(247,147,30,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/scikitlearn/ffffff" width="15" height="15" alt="SKL" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ bottom: '19%', left: '7%', animationDelay: '1.75s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#11557C', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(17,85,124,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/plotly/ffffff" width="15" height="15" alt="MPL" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ top: '45%', left: '4%', animationDelay: '2.1s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#D00000', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(208,0,0,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/keras/ffffff" width="15" height="15" alt="KRS" style={{ display: 'block' }} />
                </div>
              </div>

              <div className="absolute animate-bounce-subtle" style={{ top: '19%', left: '7%', animationDelay: '2.45s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#0073B7', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,115,183,0.45)', border: '1.5px solid rgba(255,255,255,0.25)' }}>
                  <img src="https://cdn.simpleicons.org/anaconda/ffffff" width="15" height="15" alt="XGB" style={{ display: 'block' }} />
                </div>
              </div>

              {/* Pitch label */}
              <div className="absolute" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%) translateY(26px)', pointerEvents: 'none' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '5.5px', color: 'rgba(26,28,26,0.3)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>PITCH_LOADED</span>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RevealOnScroll className="glass-panel rounded-2xl p-10 group hover:-translate-y-2 transition-transform duration-500 border border-on-surface/5" delay={0}>
            <div className="flex justify-between items-start mb-16">
              <span className="font-meta-code text-label-caps text-on-surface-variant bg-surface px-3 py-1 rounded-full border border-on-surface/10">Ref: 01</span>
              <span className="material-symbols-outlined text-3xl text-primary opacity-50 group-hover:opacity-100 transition-opacity">terminal</span>
            </div>
            <div className="font-display text-[2.5rem] font-bold text-on-surface mb-4 leading-none tracking-tighter">
              15+
            </div>
            <div className="font-meta-code text-meta-code text-primary mb-4 font-bold">
              Projects Deployed
            </div>
            <p className="font-body-md text-on-surface-variant">
              End-to-end analytical architectures built for scale.
            </p>
          </RevealOnScroll>

          <RevealOnScroll className="glass-panel rounded-2xl p-10 group hover:-translate-y-2 transition-transform duration-500 border border-on-surface/5" delay={0.1}>
            <div className="flex justify-between items-start mb-16">
              <span className="font-meta-code text-label-caps text-on-surface-variant bg-surface px-3 py-1 rounded-full border border-on-surface/10">Ref: 02</span>
              <span className="material-symbols-outlined text-3xl text-primary opacity-50 group-hover:opacity-100 transition-opacity">code</span>
            </div>
            <div className="font-display text-[2.5rem] font-bold text-on-surface mb-4 leading-none tracking-tighter">
              2.4k
            </div>
            <div className="font-meta-code text-meta-code text-primary mb-4 font-bold">
              Total Commits
            </div>
            <p className="font-body-md text-on-surface-variant">
              Continuous integration &amp; development pipelines.
            </p>
          </RevealOnScroll>

          <RevealOnScroll className="glass-panel rounded-2xl p-10 group hover:-translate-y-2 transition-transform duration-500 border border-on-surface/5" delay={0.2}>
            <div className="flex justify-between items-start mb-16">
              <span className="font-meta-code text-label-caps text-on-surface-variant bg-surface px-3 py-1 rounded-full border border-on-surface/10">Ref: 03</span>
              <span className="material-symbols-outlined text-3xl text-primary opacity-50 group-hover:opacity-100 transition-opacity">school</span>
            </div>
            <div className="font-display text-[2.5rem] font-bold text-on-surface mb-4 leading-none tracking-tighter">
              500+
            </div>
            <div className="font-meta-code text-meta-code text-primary mb-4 font-bold">
              Students Taught
            </div>
            <p className="font-body-md text-on-surface-variant">
              Mentoring the next data generation.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Brief Methodology Section */}
      <section className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop py-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24 items-center">
          <RevealOnScroll className="w-full md:w-5/12 aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
            <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100" alt="A clean, technical top-down photograph of an organized workspace" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcZjAymo79fdYrp4wMzKG_dcWJ66LLqp6XV-pVSNA8rrKV4cQNpI2ZE1GY09HegsjV9bxSrBUhJ5s_lSuBr3J6Xjt3_3UwpE1yfBY58DHPYIJ1F0B9rsMkI0W42xK46Q6sQ4qoaBok3SogKSdfDtqYndYY20iTCpfzlrJjYMD3BsNDImi9uWbdEnso4A2xJuKbUrQuzThJ-9ZNJk4JXE_W6ekZBu8asPVYQtgHLN-xbHlHP9OK3BuH" />
            <div className="absolute inset-0 border border-white/20 rounded-3xl pointer-events-none mix-blend-overlay"></div>
            <div className="absolute top-6 left-6 glass-panel px-4 py-2 font-meta-code text-[10px] uppercase tracking-widest rounded-full border border-on-surface/20 shadow-lg text-on-surface">
              IMG_MANIFEST_01
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="w-full md:w-7/12 space-y-10" delay={0.2}>
            <div className="font-meta-code text-meta-code text-primary uppercase tracking-widest">[ Framework ]</div>
            <h3 className="font-display text-[3rem] md:text-[4rem] leading-[1.1] font-bold tracking-tighter">The Data<br />Philosophy</h3>
            <div className="glass-panel p-8 rounded-2xl border-l-4 border-l-primary border-t border-r border-b border-on-surface/5">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                I believe that data isn't just numbers on a screen; it's a structural foundation for better decisions. My approach combines rigorous statistical modeling with a keen eye for business narrative.
              </p>
            </div>
            <ul className="space-y-6 font-meta-code border-t border-on-surface/10 pt-8">
              <li className="flex items-center gap-6 group cursor-default">
                <span className="text-primary/40 text-2xl font-light group-hover:text-primary transition-colors">01</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">Exploratory Integrity</span>
              </li>
              <li className="flex items-center gap-6 group cursor-default">
                <span className="text-primary/40 text-2xl font-light group-hover:text-primary transition-colors">02</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">Scalable Architecture</span>
              </li>
              <li className="flex items-center gap-6 group cursor-default">
                <span className="text-primary/40 text-2xl font-light group-hover:text-primary transition-colors">03</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">Meaningful Narrative</span>
              </li>
            </ul>
            <div className="pt-4">
              <a className="inline-flex items-center gap-3 font-meta-code text-meta-code text-on-surface hover:text-primary transition-colors group" href="#">
                <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-sm">download</span>
                </span>
                <span className="underline underline-offset-4 decoration-on-surface/30 group-hover:decoration-primary/50">Kshitij Maheshwari.pdf</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  )
}
