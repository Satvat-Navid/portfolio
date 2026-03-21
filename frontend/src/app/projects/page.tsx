import Link from "next/link";

export default function Projects() {
  return (
    <div className="font-body selection:bg-accent-cyan/30 selection:text-white min-h-screen flex flex-col bg-bg-primary text-text-primary">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-bg-primary/60 backdrop-blur-[20px] border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="font-mono text-accent-green text-sm font-medium tracking-tight">satwat@portfolio:~$</div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/home" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; home
            </Link>
            <Link href="/about" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; about
            </Link>
            <Link href="/projects" className="font-headline tracking-tight text-xs uppercase font-bold text-accent-cyan border-b-2 border-accent-cyan pb-1">
              &gt; projects
            </Link>
            <Link href="/contact" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden md:block font-mono text-xs text-accent-purple opacity-60">ls projects</span>
            <button className="bg-accent-cyan text-bg-primary px-5 py-2 rounded-lg font-headline text-xs uppercase font-bold hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all duration-300 transform active:scale-95 cursor-pointer">
              Resume
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-20 px-6 max-w-screen-xl mx-auto w-full relative z-10">
        {/* Terminal Header Section */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-6">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-accent-green"></div>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white text-terminal-glow">
            &gt; ls projects <span className="text-text-secondary/30 font-mono text-2xl md:text-4xl">--filter=featured</span>
          </h1>
          <p className="text-text-secondary max-w-2xl text-lg font-light leading-relaxed">
            A curated execution of digital architectures, focusing on distributed systems, AI engineering, and high-performance production pipelines.
          </p>
        </section>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project Card 1: Gyan-Dhwani */}
          <div className="glass-card p-8 flex flex-col h-full rounded-xl">
            <div className="flex justify-between items-start mb-6">
              <span className="material-symbols-outlined text-accent-cyan text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>record_voice_over</span>
              <div className="flex space-x-3">
                <a className="text-text-secondary/60 hover:text-accent-cyan transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>trophy</span>
                </a>
                <a className="text-text-secondary/60 hover:text-accent-cyan transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>code</span>
                </a>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-white mb-3">Gyan-Dhwani</h3>
            <p className="text-text-secondary text-sm mb-4 leading-relaxed">
              Voice-First AI Telephony connecting rural users via phone calls. Achieved 2–4s latency and secured 2nd place at Anveshana.
            </p>
            <div className="mb-8 font-mono text-[11px] text-accent-green/80">
              <span className="block">LATENCY: 2.0-4.0s</span>
              <span className="block">DEPLOY_MODE: Asterisk/VoIP</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">Python</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">VoIP</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">STT</span>
            </div>
            <div className="mt-auto pt-6 border-t border-white/10">
              <button className="w-full py-3 rounded-lg border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 hover:bg-accent-cyan/5 transition-all cursor-pointer">
                Inspect Node [01]
              </button>
            </div>
          </div>

          {/* Project Card 2: AKGEC Bot */}
          <div className="glass-card p-8 flex flex-col h-full rounded-xl">
            <div className="flex justify-between items-start mb-6">
              <span className="material-symbols-outlined text-accent-cyan text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
              <div className="flex space-x-3">
                <a className="text-text-secondary/60 hover:text-accent-cyan transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>open_in_new</span>
                </a>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-white mb-3">AKGEC Bot</h3>
            <p className="text-text-secondary text-sm mb-4 leading-relaxed">
              Production-grade RAG chatbot for information retrieval. Reduced hallucinations from 40% to &lt;10% and optimized TTFT to 800ms.
            </p>
            <div className="mb-8 font-mono text-[11px] text-accent-green/80">
              <span className="block">TTFT: 800ms</span>
              <span className="block">ACCURACY_GAIN: +30%</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">FastAPI</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">LangChain</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">Vector DB</span>
            </div>
            <div className="mt-auto pt-6 border-t border-white/10">
              <button className="w-full py-3 rounded-lg border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 hover:bg-accent-cyan/5 transition-all cursor-pointer">
                Launch Proto [02]
              </button>
            </div>
          </div>

          {/* Project Card 3: Digit Scanner */}
          <div className="glass-card p-8 flex flex-col h-full rounded-xl">
            <div className="flex justify-between items-start mb-6">
              <span className="material-symbols-outlined text-accent-cyan text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>grid_view</span>
              <div className="flex space-x-3">
                <a className="text-text-secondary/60 hover:text-accent-cyan transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
                </a>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-white mb-3">Digit Scanner</h3>
            <p className="text-text-secondary text-sm mb-4 leading-relaxed">
              Custom neural network built from scratch using NumPy. Implemented backpropagation and Leaky ReLU for 99.77% accuracy.
            </p>
            <div className="mb-8 font-mono text-[11px] text-accent-green/80">
              <span className="block">ACCURACY: 99.77%</span>
              <span className="block">ENGINE: NumPy-Native</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">NumPy</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">Deep Learning</span>
            </div>
            <div className="mt-auto pt-6 border-t border-white/10">
              <button className="w-full py-3 rounded-lg border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 hover:bg-accent-cyan/5 transition-all cursor-pointer">
                View Matrix [03]
              </button>
            </div>
          </div>

          {/* Project Card 4: Linux AI Server */}
          <div className="glass-card p-8 flex flex-col h-full rounded-xl">
            <div className="flex justify-between items-start mb-6">
              <span className="material-symbols-outlined text-accent-cyan text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>dns</span>
              <div className="flex space-x-3">
                <span className="material-symbols-outlined text-text-secondary/40 text-xl" style={{fontVariationSettings: "'FILL' 1"}}>settings_ethernet</span>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-white mb-3">Linux AI Server</h3>
            <p className="text-text-secondary text-sm mb-4 leading-relaxed">
              Bare-metal AI infrastructure hosted on 2GB RAM. Bypassed CGNAT with Cloudflare Tunnels and automated via Bash.
            </p>
            <div className="mb-8 font-mono text-[11px] text-accent-green/80">
              <span className="block">SERVICES: 3_LIVE</span>
              <span className="block">ENV: Ubuntu/Debian</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">Linux</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">Nginx</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-accent-purple border border-white/5">DevOps</span>
            </div>
            <div className="mt-auto pt-6 border-t border-white/10">
              <button className="w-full py-3 rounded-lg border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 hover:bg-accent-cyan/5 transition-all cursor-pointer">
                Server Status [04]
              </button>
            </div>
          </div>

          {/* Project Card 5 (Empty/Placeholder) */}
          <div className="glass-card border-dashed border-white/20 p-8 flex flex-col items-center justify-center h-full rounded-xl group cursor-pointer hover:border-accent-cyan/40 min-h-[400px]">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-accent-cyan/10 transition-colors">
              <span className="material-symbols-outlined text-text-secondary/40 group-hover:text-accent-cyan" style={{fontVariationSettings: "'FILL' 1"}}>add</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary/50 group-hover:text-accent-cyan/80">Initialize Next Project</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-10 mt-auto bg-bg-primary/40 backdrop-blur-[10px] border-t border-white/5 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 w-full max-w-screen-2xl mx-auto gap-6">
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/60">
            UPTIME: 99.9% | STATUS: OPTIMAL | KERNEL: V2.4.0-LUMINESCENT
          </div>
          <div className="flex gap-10">
            <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 hover:text-accent-green transition-colors duration-300" href="#">GITHUB</a>
            <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 hover:text-accent-green transition-colors duration-300" href="#">LINKEDIN</a>
            <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 hover:text-accent-green transition-colors duration-300" href="#">DOCS</a>
          </div>
        </div>
      </footer>

      {/* Holographic Ambient Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] left-[20%] w-[300px] h-[300px] bg-accent-green/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
    </div>
  );
}