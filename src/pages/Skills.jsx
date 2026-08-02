import { useEffect, useRef } from 'react'
import RevealOnScroll from '../components/RevealOnScroll'

export default function Skills() {
  const scannerRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (scannerRef.current) {
        scannerRef.current.style.left = `${e.clientX}px`
        scannerRef.current.style.top = `${e.clientY}px`
        scannerRef.current.style.opacity = '1'
      }
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="relative z-10 pt-32 pb-24 min-h-screen">
      <div ref={scannerRef} id="scanner">
        <div className="scan-line"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Header */}
        <RevealOnScroll className="mb-8">
          <p className="font-meta-code text-meta-code uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary"></span>
            [ Capabilities Map ]
          </p>
          <h1 className="font-display text-[4rem] leading-none font-bold tracking-tighter uppercase text-on-surface">
            Skills Graph
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="mb-20">
          <p className="font-body-md text-on-surface-variant max-w-2xl leading-relaxed">
            Hover over nodes to explore interconnected domains. This representation models technical capabilities as a graph rather than a linear list, reflecting true architectural understanding.
          </p>
        </RevealOnScroll>

        {/* Knowledge Graph Visualization */}
        <RevealOnScroll delay={0.2}>
          <div id="graph-container" className="rounded-3xl border border-on-surface/10 bg-surface-container-high/30 mb-24 hidden md:block">
            
            {/* Center Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary rounded-full flex items-center justify-center text-on-primary font-display font-bold text-2xl z-20 shadow-[0_0_40px_rgba(0,50,125,0.3)]">
              Core
            </div>

            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
              <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="rgba(0,50,125,0.15)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="rgba(0,50,125,0.15)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="rgba(0,50,125,0.15)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="rgba(0,50,125,0.15)" strokeWidth="2" strokeDasharray="4 4" />
            </svg>

            {/* Cluster 1: Machine Learning */}
            <div className="node-cluster" style={{ top: '25%', left: '25%', transform: 'translate(-50%, -50%)' }}>
              <div className="node-bg-number">01</div>
              <div className="orbit-container">
                <div className="orbit-tag" style={{ animationDelay: '0s' }}>Scikit-Learn</div>
                <div className="orbit-tag" style={{ animationDelay: '-3.3s' }}>TensorFlow</div>
                <div className="orbit-tag" style={{ animationDelay: '-6.6s' }}>PyTorch</div>
              </div>
              <div className="node-center">
                <span className="material-symbols-outlined mb-2 text-primary">model_training</span>
                <span className="font-headline-md text-sm font-bold">Machine Learning</span>
              </div>
            </div>

            {/* Cluster 2: Data Engineering */}
            <div className="node-cluster" style={{ top: '25%', left: '75%', transform: 'translate(-50%, -50%)' }}>
              <div className="node-bg-number">02</div>
              <div className="orbit-container">
                <div className="orbit-tag" style={{ animationDelay: '-1s' }}>SQL</div>
                <div className="orbit-tag" style={{ animationDelay: '-4.3s' }}>Spark</div>
                <div className="orbit-tag" style={{ animationDelay: '-7.6s' }}>Airflow</div>
              </div>
              <div className="node-center">
                <span className="material-symbols-outlined mb-2 text-primary">database</span>
                <span className="font-headline-md text-sm font-bold">Data Engineering</span>
              </div>
            </div>

            {/* Cluster 3: Analytics & Viz */}
            <div className="node-cluster" style={{ top: '75%', left: '25%', transform: 'translate(-50%, -50%)' }}>
              <div className="node-bg-number">03</div>
              <div className="orbit-container">
                <div className="orbit-tag" style={{ animationDelay: '-2s' }}>Pandas</div>
                <div className="orbit-tag" style={{ animationDelay: '-5.3s' }}>Matplotlib</div>
                <div className="orbit-tag" style={{ animationDelay: '-8.6s' }}>Tableau</div>
              </div>
              <div className="node-center">
                <span className="material-symbols-outlined mb-2 text-primary">insights</span>
                <span className="font-headline-md text-sm font-bold">Analytics & Viz</span>
              </div>
            </div>

            {/* Cluster 4: Infrastructure */}
            <div className="node-cluster" style={{ top: '75%', left: '75%', transform: 'translate(-50%, -50%)' }}>
              <div className="node-bg-number">04</div>
              <div className="orbit-container">
                <div className="orbit-tag" style={{ animationDelay: '-2.5s' }}>Docker</div>
                <div className="orbit-tag" style={{ animationDelay: '-5.8s' }}>AWS</div>
                <div className="orbit-tag" style={{ animationDelay: '-9.1s' }}>Git</div>
              </div>
              <div className="node-center">
                <span className="material-symbols-outlined mb-2 text-primary">cloud</span>
                <span className="font-headline-md text-sm font-bold">Infrastructure</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Mobile List View (Fallback for graph) */}
        <div className="md:hidden space-y-8 mb-24">
          <div className="glass-panel p-6 rounded-2xl border border-on-surface/10">
            <h3 className="font-headline-md font-bold mb-4 text-primary">01. Machine Learning</h3>
            <div className="flex flex-wrap gap-2">
              {['Scikit-Learn', 'TensorFlow', 'PyTorch'].map(tag => (
                <span key={tag} className="font-meta-code text-xs px-3 py-1 bg-surface-container rounded-full border border-on-surface/5">{tag}</span>
              ))}
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-on-surface/10">
            <h3 className="font-headline-md font-bold mb-4 text-primary">02. Data Engineering</h3>
            <div className="flex flex-wrap gap-2">
              {['SQL', 'Spark', 'Airflow'].map(tag => (
                <span key={tag} className="font-meta-code text-xs px-3 py-1 bg-surface-container rounded-full border border-on-surface/5">{tag}</span>
              ))}
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-on-surface/10">
            <h3 className="font-headline-md font-bold mb-4 text-primary">03. Analytics & Viz</h3>
            <div className="flex flex-wrap gap-2">
              {['Pandas', 'Matplotlib', 'Tableau'].map(tag => (
                <span key={tag} className="font-meta-code text-xs px-3 py-1 bg-surface-container rounded-full border border-on-surface/5">{tag}</span>
              ))}
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-on-surface/10">
            <h3 className="font-headline-md font-bold mb-4 text-primary">04. Infrastructure</h3>
            <div className="flex flex-wrap gap-2">
              {['Docker', 'AWS', 'Git'].map(tag => (
                <span key={tag} className="font-meta-code text-xs px-3 py-1 bg-surface-container rounded-full border border-on-surface/5">{tag}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
