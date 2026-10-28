import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-bg-primary text-text-primary font-body selection:bg-accent-cyan/30 selection:text-white min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-bg-primary/60 backdrop-blur-[20px] border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="font-mono text-accent-green text-sm font-medium tracking-tight">satwat@portfolio:~$</div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/home" className="font-headline tracking-tight text-xs uppercase font-bold text-accent-cyan border-b-2 border-accent-cyan pb-1">
              &gt; home
            </Link>
            <Link href="/about" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; about
            </Link>
            <Link href="/projects" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; projects
            </Link>
            <Link href="/contact" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden md:block font-mono text-xs text-accent-purple opacity-60">ls home</span>
            <button className="bg-accent-cyan text-bg-primary px-5 py-2 rounded-lg font-headline text-xs uppercase font-bold hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all duration-300 transform active:scale-95 cursor-pointer">
              Resume
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-24 px-6 max-w-7xl mx-auto w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side: Content */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-3 py-1 glass-panel rounded-full border-accent-green/20">
                <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_#22ff88]"></span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green">STATUS: ACTIVE_ARCHITECT</span>
              </div>
              <h1 className="font-headline text-6xl md:text-8xl font-bold tracking-tighter text-white leading-[1.1]">
                Satwat Navid
              </h1>
              <p className="font-mono text-lg md:text-xl text-accent-cyan font-medium">
                AI Engineer • Systems Builder • Generative AI Developer
              </p>
              <p className="font-body text-xl text-text-secondary leading-relaxed max-w-xl">
                I design and deploy real-world AI systems — from neural networks built from scratch to production-grade RAG pipelines and voice-first AI platforms.
              </p>
            </div>

            {/* Metrics Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 hover:border-accent-cyan/30 transition-colors">
                <div className="font-mono text-[10px] text-text-secondary mb-1 uppercase tracking-widest">Accuracy</div>
                <div className="text-3xl font-headline font-bold text-white">99.7%</div>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 hover:border-accent-cyan/30 transition-colors">
                <div className="font-mono text-[10px] text-text-secondary mb-1 uppercase tracking-widest">Latency</div>
                <div className="text-3xl font-headline font-bold text-white">&lt;800ms</div>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 hover:border-accent-purple/30 transition-colors">
                <div className="font-mono text-[10px] text-text-secondary mb-1 uppercase tracking-widest">Deployment</div>
                <div className="text-xl font-headline font-bold text-accent-purple uppercase tracking-tight">Prod Ready</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/projects" className="px-8 py-3 bg-accent-cyan text-bg-primary font-headline font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all transform active:scale-95 flex items-center gap-2 cursor-pointer">
                <span>View Projects</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link href="/contact" className="px-8 py-3 glass-panel text-text-primary font-headline font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-white/10 transition-all active:scale-95 cursor-pointer">
                Contact
              </Link>
              <button className="px-8 py-3 glass-panel text-accent-purple font-headline font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-white/10 transition-all active:scale-95 cursor-pointer">
                Resume
              </button>
            </div>
          </div>

          {/* Right Side: Visual Identity (Portrait + Data Rainfall) */}
          <div className="lg:col-span-5 space-y-8 relative">
            <div className="glass-panel rounded-2xl p-1 shadow-2xl relative overflow-hidden group border-white/10">
              <div className="bg-bg-secondary/80 rounded-xl relative overflow-hidden aspect-[4/5] sm:aspect-square">
                {/* Data Rainfall Background */}
                <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none z-0">
                  <div className="data-stream" style={{ left: "5%", animationDuration: "4s", animationDelay: "0s" }}>AI_PROC_INIT</div>
                  <div className="data-stream" style={{ left: "15%", animationDuration: "7s", animationDelay: "1.5s" }}>RAG_QUERY_EXEC</div>
                  <div className="data-stream" style={{ left: "25%", animationDuration: "5s", animationDelay: "0.5s" }}>SYSTEM_LOAD_V4</div>
                  <div className="data-stream" style={{ left: "35%", animationDuration: "8s", animationDelay: "2.2s" }}>MODEL_WEIGHTS_VALID</div>
                  <div className="data-stream" style={{ left: "45%", animationDuration: "4.5s", animationDelay: "0.2s" }}>NODE_STREAMS_ACTIVE</div>
                  <div className="data-stream" style={{ left: "55%", animationDuration: "6.5s", animationDelay: "1.1s" }}>LATENCY_OPT_800ms</div>
                  <div className="data-stream" style={{ left: "65%", animationDuration: "5.8s", animationDelay: "0.8s" }}>ARCH_LEVEL_S1</div>
                  <div className="data-stream" style={{ left: "75%", animationDuration: "4.2s", animationDelay: "1.7s" }}>KERNEL_LUMINESCENT</div>
                  <div className="data-stream" style={{ left: "85%", animationDuration: "7.2s", animationDelay: "0.4s" }}>PROD_READY_TRUE</div>
                  <div className="data-stream" style={{ left: "95%", animationDuration: "5.5s", animationDelay: "2.5s" }}>010110_EXEC</div>
                </div>
                {/* Portrait Image */}
                <img alt="Satwat Navid Portrait" className="w-full h-full object-cover mix-blend-lighten contrast-[1.05] relative z-10" src="https://lh3.googleusercontent.com/aida/ADBb0ugBO4NIROIBa2RoQ_KRkIMD5cvGGqF6UCZ5sd2iVSDPLuSSEZDdw2bi6qGEbeE4rxdr639d61uYJbyqGKAAS_phyU-fpAqSqmp_533-Mrjbzn6SWrYgZlin9_YkwFLzS4Umla3LQQZNq3nCRAfGQLFg9KqR2kR_7lgI7zg6GXz4Rax2j5aAbdvuER0MFm7ctmK5sr0wU6Ftk2hPQIFEjtAd_Ez3bASpg_Cl_nnk2ZNkv9_-tF_4rtYqHNwO1WV3sSuHP3pUB5RSXg"/>
                {/* Identification Overlay */}
                <div className="absolute top-4 right-4 z-20 font-mono text-[10px] text-accent-cyan/40 bg-bg-primary/80 px-2 py-1 rounded">ID: 0x55F2A</div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent z-20"></div>
                <div className="absolute bottom-6 left-6 right-6 z-30">
                  <div className="glass-panel border-white/5 p-4 rounded-lg flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-accent-cyan tracking-widest">SUBJECT IDENTIFIED</span>
                      <span className="material-symbols-outlined text-accent-cyan text-xs" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                    </div>
                    <div className="h-px bg-white/10 w-full"></div>
                    <div className="text-sm font-mono text-text-primary/80">GEN_AI_SPECIALIST_V4.0</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Quote Box */}
            <div className="relative pl-6 border-l-2 border-accent-purple/40 italic text-text-secondary font-body py-2">
              <span className="absolute -left-3 top-0 text-accent-purple text-4xl leading-none opacity-50 font-serif">&quot;</span>
              I don&apos;t just train models. I build systems that work in the real world.
            </div>
          </div>
        </div>

        {/* Terminal Section */}
        <div className="mt-24">
          <div className="glass-panel rounded-t-2xl border-b-0 px-6 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
            <div className="w-3 h-3 rounded-full bg-accent-green/40"></div>
            <div className="w-3 h-3 rounded-full bg-accent-cyan/40"></div>
            <div className="ml-4 font-mono text-[10px] text-text-secondary/60 tracking-[0.2em] uppercase">System Console — node_01</div>
          </div>
          <div className="glass-panel bg-bg-secondary/90 p-8 rounded-b-2xl font-mono text-sm leading-relaxed min-h-[160px] border-t-0 border-white/10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-accent-green font-bold">satwat@ai:~$</span>
                <span className="text-text-primary">whoami</span>
              </div>
              <div className="text-text-secondary opacity-80 pl-4">
                AI Engineer | Systems Architect | Builder
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="text-accent-green font-bold">satwat@ai:~$</span>
                <span className="text-text-primary">./fetch_recent_deployment.sh</span>
                <span className="w-2 h-5 bg-accent-cyan animate-neon-pulse inline-block align-middle ml-1"></span>
              </div>
              <div className="text-accent-purple/60 text-xs pl-4">
                [SUCCESS] Deployment complete: RAG-System-v2.0.4 - Latency Optimized.
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-bg-primary/80 backdrop-blur-xl border-t border-white/5 relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/60">
              UPTIME: 99.9% | STATUS: OPTIMAL
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/40">
              © 2024 SATWAT NAVIED // KERNEL: V2.4.0-LUMINESCENT
            </div>
          </div>
          <div className="flex items-center gap-8">
            <a className="text-text-secondary hover:text-accent-cyan transition-all transform hover:scale-110" href="#">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
            </a>
            <a className="text-text-secondary hover:text-accent-cyan transition-all transform hover:scale-110" href="#">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
            <a className="text-text-secondary hover:text-accent-cyan transition-all transform hover:scale-110" href="#">
              <span className="material-symbols-outlined text-xl">terminal</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Background Atmospheric Glows */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none z-[-1]"></div>
      <div className="fixed top-[40%] left-[20%] w-[300px] h-[300px] bg-accent-green/5 rounded-full blur-[100px] pointer-events-none z-[-1]"></div>
    </div>
  );
}