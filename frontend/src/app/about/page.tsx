import Link from "next/link";

export default function About() {
  return (
    <div className="bg-bg-primary text-text-primary font-body selection:bg-accent-cyan/30 selection:text-white min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-bg-primary/60 backdrop-blur-[20px] border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="font-mono text-accent-green text-sm font-medium tracking-tight">satwat@portfolio:~$</div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/home" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              home
            </Link>
            <Link href="/about" className="font-headline tracking-tight text-xs uppercase font-bold text-accent-cyan border-b-2 border-accent-cyan pb-1">
              about
            </Link>
            <Link href="/contact" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              contact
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

      <main className="flex-grow pt-32 pb-20 px-6 max-w-7xl mx-auto w-full z-10 relative">
        {/* Hero Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side: Terminal Visual */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel rounded-2xl p-1 shadow-2xl overflow-hidden relative group">
              <div className="bg-[#0b0f19]/80 rounded-xl p-6 font-mono text-sm leading-relaxed relative min-h-[420px]">
                <div className="flex gap-2 mb-8">
                  <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-accent-green/40"></div>
                  <div className="w-3 h-3 rounded-full bg-accent-cyan/40"></div>
                </div>
                <div className="space-y-5">
                  <div className="flex gap-3">
                    <span className="text-accent-green font-bold">$</span>
                    <span className="text-accent-cyan">cat about.txt</span>
                  </div>
                  <div className="text-text-secondary leading-relaxed space-y-4 text-xs sm:text-sm">
                    <p>&quot;I&apos;m an Artificial Intelligence Engineering student focused on building end-to-end AI systems — not just models, but complete products.&quot;</p>
                    <div className="pt-2">
                      <p><span className="text-accent-purple">Current_Focus:</span> Real-world users (incl. no internet)</p>
                      <p><span className="text-accent-purple">Status:</span> System Stable / Collaborating</p>
                      <p><span className="text-accent-purple">Intersections:</span> DL, Backend, Infra_Deploy</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/5">
                    <div className="flex gap-3">
                      <span className="text-accent-green font-bold">$</span>
                      <span className="text-accent-cyan">ls intersections/</span>
                    </div>
                    <div className="grid grid-cols-1 gap-y-2 mt-4 text-[11px] opacity-70 tracking-wide uppercase">
                      <span>[01] Deep Learning</span>
                      <span>[02] Backend Systems</span>
                      <span>[03] Infrastructure &amp; Deployment</span>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <span className="text-accent-green font-bold">$</span>
                    <span className="w-2.5 h-5 bg-accent-cyan animate-neon-pulse"></span>
                  </div>
                </div>
                {/* Atmospheric Background Image */}
                <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
                  <img alt="Abstract digital grid pattern" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZRKlLznk_HSQ74gM-pJi7xYZ3jH5c1SFVPJwtLqD1s-ieo4ub74PNCaRJ6TNxH7Yktf6DEeUE614urTca8vgJhnKomCAXD__kwNyk9MU84inkRa_rnbtvqukPG41rKYoPru56rdoS9Qyz9dcpYZIQ2wmEKOLRm1EgLrnwN0gYY5RrDWfwNXjv6_ztEeaIboJHXYaMoruII8u0LmiXIAsTh2ZP2U0j0WOR-OAFeQu0a5gK6zQjs5LWLmKhpkFWqB3wIJRfBsnJQzsv"/>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Content & Skills */}
          <div className="lg:col-span-7 space-y-16">
            <section>
              <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
                Systems <br/>
                <span className="text-transparent bg-clip-text holographic-glow">Architect.</span>
              </h2>
              <p className="font-body text-xl text-text-secondary leading-relaxed max-w-2xl">
                I design and deploy real-world AI systems — from neural networks built from scratch to production-grade RAG pipelines and voice-first AI platforms.
              </p>
            </section>

            {/* Skills Grid Section */}
            <section className="space-y-8">
              {/* Languages & Frameworks */}
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-green whitespace-nowrap">Languages_&amp;_Frameworks</h3>
                  <div className="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Python (FastAPI)</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>database</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">SQL</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>code</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">C++</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Bash</span>
                  </div>
                </div>
              </div>

              {/* AI / ML */}
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-cyan whitespace-nowrap">AI_/_ML_Nodes</h3>
                  <div className="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Neural Networks</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>hub</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">RAG Pipelines</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>link</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">LangChain / Pinecone</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>memory</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Groq LPU</span>
                  </div>
                </div>
              </div>

              {/* Systems & Infrastructure */}
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-purple whitespace-nowrap">Systems_&amp;_Infra</h3>
                  <div className="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>settings_ethernet</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Linux (Ubuntu)</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>package_2</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Docker / Nginx</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>router</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Cloudflare Tunnels</span>
                  </div>
                  <div className="glass-panel hover:bg-white/10 transition-all duration-500 group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-white/5">
                    <span className="material-symbols-outlined text-accent-cyan opacity-60 group-hover:opacity-100 transition-opacity text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>call</span>
                    <span className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">Asterisk (VoIP)</span>
                  </div>
                </div>
              </div>
            </section>

            {/* System Log / Experience Timeline */}
            <div className="space-y-6">
              <div className="glass-panel glow-cyan p-8 rounded-2xl border-l-4 border-accent-cyan group hover:bg-white/[0.08] transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-headline text-2xl font-bold text-white">Leadership &amp; Mentorship</h4>
                  <span className="font-mono text-[10px] text-accent-green bg-accent-green/10 px-2 py-1 rounded">CORE MEMBER — MLCOE</span>
                </div>
                <p className="text-text-secondary text-base leading-relaxed">
                  Mentored 50+ students in AI &amp; development. Conducted GenAI &amp; Data Science workshops, helping students debug and ship real-world projects.
                </p>
              </div>
              <div className="glass-panel glow-purple p-8 rounded-2xl border-l-4 border-accent-purple group hover:bg-white/[0.08] transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-headline text-2xl font-bold text-white">Achievements</h4>
                  <span className="font-mono text-[10px] text-accent-purple bg-accent-purple/10 px-2 py-1 rounded">SYSTEM_RECOGNIZED</span>
                </div>
                <div className="space-y-2 text-text-secondary text-base leading-relaxed">
                  <p>• 🥈 2nd Place — Anveshana Science &amp; Engineering Competition</p>
                  <p>• 📜 Data Science &amp; Machine Learning Certification (Udemy)</p>
                </div>
              </div>
            </div>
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

      {/* Background Atmospheric Glows */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none z-[-1]"></div>
      <div className="fixed top-[40%] left-[20%] w-[300px] h-[300px] bg-accent-green/5 rounded-full blur-[100px] pointer-events-none z-[-1]"></div>
    </div>
  );
}