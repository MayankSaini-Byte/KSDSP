import RevealOnScroll from '../components/RevealOnScroll'

export default function Certifications() {
  const certifications = [
    {
      title: "TensorFlow Developer Certificate",
      issuer: "Google",
      date: "2023",
      icon: "psychology"
    },
    {
      title: "AWS Certified Machine Learning – Specialty",
      issuer: "Amazon Web Services",
      date: "2022",
      icon: "cloud"
    },
    {
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2021",
      icon: "network_node"
    },
    {
      title: "Advanced SQL for Data Scientists",
      issuer: "Stanford Online",
      date: "2021",
      icon: "database"
    }
  ]

  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-20">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ Validations ]
          </p>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-8">
            <h1 className="font-display text-[4rem] leading-none font-bold tracking-tighter uppercase text-on-surface">
              Credentials
            </h1>
            <div className="font-meta-code text-sm text-on-surface-variant max-w-sm">
              Verified domain expertise and technical certifications.
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-6">
            {/* Degree / Core */}
            <RevealOnScroll className="glass-panel p-8 rounded-2xl border-l-4 border-l-primary custom-border mb-12">
              <div className="flex justify-between items-start mb-4">
                <div className="font-meta-code text-xs text-primary font-bold uppercase tracking-widest">Core Degree</div>
                <div className="font-meta-code text-xs text-on-surface-variant">2018 — 2022</div>
              </div>
              <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-2">
                B.Tech in Metallurgical &amp; Materials Engineering
              </h3>
              <div className="font-body-md text-on-surface-variant mb-6">
                Indian Institute of Technology, Madras (IITM)
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="font-meta-code text-[10px] text-on-surface-variant uppercase tracking-widest">Focus</span>
                  <span className="font-meta-code text-sm font-bold">Computational Materials Science</span>
                </div>
              </div>
            </RevealOnScroll>

            <h2 className="font-headline-md text-xl font-bold text-on-surface mb-6 mt-16 border-b border-on-surface/10 pb-4">
              Professional Certifications
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <RevealOnScroll key={index} delay={index * 0.1} className="glass-panel p-6 rounded-xl border border-on-surface/10 hover:border-primary/40 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined">{cert.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-headline-md font-bold text-on-surface leading-snug mb-1 group-hover:text-primary transition-colors">
                        {cert.title}
                      </h4>
                      <div className="font-meta-code text-xs text-on-surface-variant">
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <RevealOnScroll delay={0.2} className="glass-panel p-8 rounded-2xl border border-on-surface/5 bg-on-surface text-surface">
                <span className="material-symbols-outlined text-4xl text-primary mb-6">format_quote</span>
                <p className="font-body-lg text-lg leading-relaxed mb-6 italic text-surface-variant">
                  "Certifications are merely checkpoints. True expertise is demonstrated through the continuous application of knowledge to novel problems."
                </p>
                <div className="font-meta-code text-xs uppercase tracking-widest text-primary">
                  — Operating Principle
                </div>
              </RevealOnScroll>
            </div>
          </div>

        </div>
      </div>
    </main>
  )
}
