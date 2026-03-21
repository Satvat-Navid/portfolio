import Link from "next/link";

export default function Contact() {
  return (
    <div className="bg-bg-primary text-text-primary font-body selection:bg-accent-cyan/30 selection:text-white min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-bg-primary/60 backdrop-blur-[20px] border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="font-mono text-accent-green text-sm font-medium tracking-tight">satwat@portfolio:~$</div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/home" className="font-mono tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; home
            </Link>
            <Link href="/about" className="font-mono tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; about
            </Link>
            <Link href="/projects" className="font-mono tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
              &gt; projects
            </Link>
            <Link href="/contact" className="font-mono tracking-tight text-xs uppercase font-bold text-accent-cyan border-b-2 border-accent-cyan pb-1">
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

      <main className="flex-grow flex flex-col justify-center items-center px-6 pt-32 pb-24 relative overflow-hidden">
        {/* Background Refraction Lines & Glows */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="holographic-line absolute top-1/4 -rotate-12 opacity-30"></div>
          <div className="holographic-line absolute top-2/3 rotate-6 opacity-30"></div>
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-accent-cyan/5 blur-[120px] rounded-full"></div>
        </div>

        {/* Hero Section Header */}
        <div className="relative z-10 text-center mb-16 max-w-2xl">
          <span className="font-mono text-accent-green text-xs tracking-[0.4em] uppercase block mb-4 opacity-80">Communication_Interface</span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-text-primary mb-6">Establish Connection</h1>
          <p className="text-text-secondary text-lg leading-relaxed font-light max-w-lg mx-auto">
            Ready to initiate collaboration or technical discourse? Drop a packet below to reach my local terminal.
          </p>
        </div>

        {/* Terminal Contact Form */}
        <section className="relative z-10 w-full max-w-4xl animate-float">
          <div className="glass-card rounded-xl overflow-hidden shadow-2xl">
            {/* Terminal Header Bar */}
            <div className="bg-white/5 px-6 py-3 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-[10px] text-text-secondary">
                <span className="material-symbols-outlined text-xs" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
                <span className="tracking-wider">bash — 120x32</span>
              </div>
              <div className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">
                v2.4.0-stable // contact.sh
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-[2px] bg-white/20"></div>
                <div className="w-2.5 h-2.5 border border-white/20 rounded-sm"></div>
                <div className="relative w-3 h-3 group cursor-pointer">
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 rotate-45 group-hover:bg-red-500/80 transition-colors"></div>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 -rotate-45 group-hover:bg-red-500/80 transition-colors"></div>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-8 md:p-12">
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Name Input */}
                  <div className="space-y-2 group">
                    <label className="font-mono text-[10px] text-text-secondary/60 block ml-1 uppercase tracking-widest">
                      <span className="text-accent-green">&gt;</span> input_user_identity
                    </label>
                    <input className="w-full bg-white/5 border-none border-b border-white/10 focus:border-accent-cyan focus:ring-0 text-text-primary font-body p-4 rounded-lg transition-all placeholder:text-text-secondary/30 neon-glow-cyan" placeholder="Your Name" type="text"/>
                  </div>
                  {/* Email Input */}
                  <div className="space-y-2 group">
                    <label className="font-mono text-[10px] text-text-secondary/60 block ml-1 uppercase tracking-widest">
                      <span className="text-accent-green">&gt;</span> input_return_address
                    </label>
                    <input className="w-full bg-white/5 border-none border-b border-white/10 focus:border-accent-cyan focus:ring-0 text-text-primary font-body p-4 rounded-lg transition-all placeholder:text-text-secondary/30 neon-glow-cyan" placeholder="email@domain.com" type="email"/>
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2 group">
                  <label className="font-mono text-[10px] text-text-secondary/60 block ml-1 uppercase tracking-widest">
                    <span className="text-accent-green">&gt;</span> input_data_payload
                  </label>
                  <textarea className="w-full bg-white/5 border-none border-b border-white/10 focus:border-accent-cyan focus:ring-0 text-text-primary font-body p-4 rounded-lg transition-all placeholder:text-text-secondary/30 neon-glow-cyan resize-none" placeholder="System message details..." rows={5}></textarea>
                </div>

                {/* Submit Button Container */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
                  <div className="flex items-center gap-3 text-text-secondary/40 font-mono text-[10px]">
                    <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>security</span>
                    ENCRYPTED_TUNNEL_ACTIVE
                  </div>
                  <button className="w-full md:w-auto px-10 py-4 bg-accent-cyan text-bg-primary font-mono font-bold text-xs rounded-lg glow-cyan hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group cursor-pointer" type="button">
                    <span>&gt; send_message</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{fontVariationSettings: "'FILL' 1"}}>send</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Terminal Footer */}
            <div className="bg-black/20 px-8 py-4 border-t border-white/5 flex items-center gap-4 overflow-hidden">
              <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_#22ff88]"></div>
              <div className="font-mono text-[9px] text-accent-green/80 whitespace-nowrap tracking-wider uppercase">
                SYSTEM_STATUS: READY // LOGGING_ENABLED: TRUE // LATENCY: 24ms
              </div>
            </div>
          </div>
        </section>

        {/* Social Links Floating */}
        <div className="mt-20 flex gap-10">
          <a className="group flex items-center gap-2 text-text-secondary/50 hover:text-accent-purple transition-colors" href="#">
            <span className="font-mono text-[10px] tracking-widest">GITHUB</span>
            <span className="w-8 h-[1px] bg-white/10 group-hover:bg-accent-purple/50 transition-all"></span>
          </a>
          <a className="group flex items-center gap-2 text-text-secondary/50 hover:text-accent-purple transition-colors" href="#">
            <span className="font-mono text-[10px] tracking-widest">LINKEDIN</span>
            <span className="w-8 h-[1px] bg-white/10 group-hover:bg-accent-purple/50 transition-all"></span>
          </a>
          <a className="group flex items-center gap-2 text-text-secondary/50 hover:text-accent-purple transition-colors" href="#">
            <span className="font-mono text-[10px] tracking-widest">X_CORP</span>
            <span className="w-8 h-[1px] bg-white/10 group-hover:bg-accent-purple/50 transition-all"></span>
          </a>
        </div>
      </main>

      {/* Footer Component */}
      <footer className="w-full py-10 mt-auto bg-bg-primary/40 backdrop-blur-[10px] border-t border-white/5">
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
    </div>
  );
}