import RevealOnScroll from '../components/RevealOnScroll'

export default function Projects() {
  const projects = [
    {
      id: "PRJ-01",
      status: "LIVE",
      title: "Predictive Curriculum Engine",
      desc: "Engineered a recommendation system that adapts curriculum paths based on student performance metrics, reducing churn by 18%.",
      tags: ["Python", "TensorFlow", "PostgreSQL"],
      link: "#"
    },
    {
      id: "PRJ-02",
      status: "STABLE",
      title: "Material Defect Classifier",
      desc: "Computer vision model developed during IITM tenure to identify micro-fractures in metallurgical samples using deep learning.",
      tags: ["PyTorch", "OpenCV", "ResNet"],
      link: "#"
    },
    {
      id: "PRJ-03",
      status: "ARCHIVED",
      title: "Cricket Analytics Dashboard",
      desc: "Interactive dashboard visualizing player performance trajectories using advanced statistical models and ball-by-ball data.",
      tags: ["Pandas", "Plotly", "Streamlit"],
      link: "#"
    },
    {
      id: "PRJ-04",
      status: "STABLE",
      title: "Distributed Pipeline Architecture",
      desc: "Redesigned ETL workflows for a scalable data ingestion system handling 50GB+ of streaming data daily.",
      tags: ["Apache Airflow", "AWS S3", "Snowflake"],
      link: "#"
    }
  ]

  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-20">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ Application Layer ]
          </p>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-8">
            <h1 className="font-display text-[4rem] leading-none font-bold tracking-tighter uppercase text-on-surface">
              Projects
            </h1>
            <div className="font-meta-code text-sm text-on-surface-variant max-w-sm">
              Selected architectural implementations and analytical models from recent deployments.
            </div>
          </div>
        </RevealOnScroll>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 0.1} className="group h-full">
              <div className="glass-panel p-8 rounded-2xl border border-on-surface/10 h-full flex flex-col hover:-translate-y-2 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,50,125,0.05)] relative overflow-hidden">
                
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-700 group-hover:scale-150"></div>

                {/* Header */}
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="font-meta-code text-xs text-on-surface-variant font-bold">{project.id}</div>
                  <div className={`font-meta-code text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border ${
                    project.status === 'LIVE' ? 'border-primary text-primary bg-primary/5' :
                    project.status === 'STABLE' ? 'border-secondary text-secondary bg-secondary/5' :
                    'border-on-surface/20 text-on-surface-variant'
                  }`}>
                    {project.status}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-4 group-hover:text-primary transition-colors relative z-10">
                  {project.title}
                </h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed mb-8 flex-grow relative z-10">
                  {project.desc}
                </p>

                {/* Footer */}
                <div className="flex justify-between items-end relative z-10">
                  <div className="flex flex-wrap gap-2 max-w-[70%]">
                    {project.tags.map(tag => (
                      <span key={tag} className="font-meta-code text-[11px] px-2 py-1 bg-surface-container rounded border border-on-surface/5 text-on-surface-variant">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="w-10 h-10 rounded-full border border-on-surface/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-on-primary transition-all duration-300">
                    <span className="material-symbols-outlined text-sm">arrow_outward</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Load More CTA */}
        <RevealOnScroll delay={0.4} className="mt-20 text-center">
          <button className="magnetic-btn font-meta-code text-sm uppercase tracking-widest px-8 py-4 border border-on-surface/20 rounded-full text-on-surface hover:bg-surface-container-high transition-colors">
            Load Extended Archives
          </button>
        </RevealOnScroll>

      </div>
    </main>
  )
}
