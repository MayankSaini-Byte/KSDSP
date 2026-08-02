import RevealOnScroll from '../components/RevealOnScroll'

export default function Contact() {
  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen flex flex-col justify-center">
      <div className="max-w-[1000px] w-full mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-16 text-center">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ Establish Connection ]
            <span className="w-8 h-[1px] bg-primary"></span>
          </p>
          <h1 className="font-display text-[4rem] md:text-[5rem] leading-none font-bold tracking-tighter uppercase text-on-surface">
            Initiate Contact
          </h1>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          
          <RevealOnScroll delay={0.1} className="order-2 md:order-1">
            <form className="space-y-8">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-transparent border-b border-on-surface/20 py-3 font-body-md text-on-surface placeholder-transparent focus:outline-none focus:border-primary transition-colors peer" 
                  placeholder="Name" 
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-3 font-meta-code text-xs text-on-surface-variant uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-4 peer-valid:text-[10px]"
                >
                  Ident / Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-transparent border-b border-on-surface/20 py-3 font-body-md text-on-surface placeholder-transparent focus:outline-none focus:border-primary transition-colors peer" 
                  placeholder="Email" 
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 top-3 font-meta-code text-xs text-on-surface-variant uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-4 peer-valid:text-[10px]"
                >
                  Return Address / Email
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message" 
                  rows="4" 
                  required
                  className="w-full bg-transparent border-b border-on-surface/20 py-3 font-body-md text-on-surface placeholder-transparent focus:outline-none focus:border-primary transition-colors peer resize-none" 
                  placeholder="Message"
                ></textarea>
                <label 
                  htmlFor="message" 
                  className="absolute left-0 top-3 font-meta-code text-xs text-on-surface-variant uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-4 peer-valid:text-[10px]"
                >
                  Payload / Message
                </label>
              </div>

              <button type="button" className="magnetic-btn font-meta-code text-sm uppercase tracking-widest px-8 py-4 bg-on-surface text-surface rounded-full hover:bg-primary transition-colors w-full md:w-auto flex items-center justify-center gap-3">
                Transmit Protocol
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="order-1 md:order-2 space-y-12">
            <div>
              <h3 className="font-meta-code text-xs uppercase tracking-widest text-on-surface-variant mb-6">Network Nodes</h3>
              <div className="space-y-4">
                <a href="mailto:contact@kshitij.maheshwari.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-on-primary transition-all text-on-surface">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <span className="font-headline-md font-bold text-lg text-on-surface group-hover:text-primary transition-colors">Direct Comm</span>
                </a>
                
                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-on-primary transition-all text-on-surface">
                    <span className="material-symbols-outlined">code</span>
                  </div>
                  <span className="font-headline-md font-bold text-lg text-on-surface group-hover:text-primary transition-colors">GitHub Repository</span>
                </a>

                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:bg-[#0A66C2] group-hover:border-[#0A66C2] group-hover:text-white transition-all text-on-surface">
                    <span className="material-symbols-outlined">work</span>
                  </div>
                  <span className="font-headline-md font-bold text-lg text-on-surface group-hover:text-primary transition-colors">LinkedIn Profile</span>
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl border border-on-surface/5 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ background: 'repeating-linear-gradient(45deg, #000, #000 1px, transparent 1px, transparent 10px)' }}></div>
              <div className="relative z-10 flex justify-between items-center">
                <div>
                  <div className="font-meta-code text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Current Coordinates</div>
                  <div className="font-headline-md font-bold text-on-surface">Bengaluru, IN</div>
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-primary/30 flex items-center justify-center relative">
                  <div className="w-2 h-2 rounded-full bg-primary animate-ping absolute"></div>
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

        </div>
      </div>
    </main>
  )
}
