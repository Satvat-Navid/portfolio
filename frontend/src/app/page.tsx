"use client";
import { useRouter } from "next/navigation";

export default function BootSequence() {
  const router = useRouter();

  const handleInitialize = () => {
    // Navigates to the home page after clicking initialize
    router.push("/home");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen selection:bg-accent-cyan/30 selection:text-white relative overflow-hidden">
      {/* Data Rainfall Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="data-stream" style={{ left: "5%", animationDuration: "4s", animationDelay: "0s" }}>AI_PROC_INIT</div>
        <div className="data-stream" style={{ left: "15%", animationDuration: "7s", animationDelay: "1.5s" }}>RAG_QUERY_EXEC</div>
        <div className="data-stream" style={{ left: "25%", animationDuration: "5s", animationDelay: "0.5s" }}>SYSTEM_LOAD_V4</div>
        <div className="data-stream" style={{ left: "35%", animationDuration: "8s", animationDelay: "2.2s" }}>MODEL_WEIGHTS_VALID</div>
        <div className="data-stream" style={{ left: "45%", animationDuration: "4.5s", animationDelay: "0.2s" }}>NODE_STREAMS_ACTIVE</div>
        <div className="data-stream" style={{ left: "75%", animationDuration: "4.2s", animationDelay: "1.7s" }}>KERNEL_LUMINESCENT</div>
        <div className="data-stream" style={{ left: "85%", animationDuration: "7.2s", animationDelay: "0.4s" }}>PROD_READY_TRUE</div>
        <div className="data-stream" style={{ left: "95%", animationDuration: "5.5s", animationDelay: "2.5s" }}>010110_EXEC</div>
      </div>

      {/* Power Toggle Header */}
      <header className="fixed top-0 w-full z-50 pointer-events-none">
        <div className="flex justify-end items-center px-6 py-6 w-full max-w-screen-2xl mx-auto">
          <button className="pointer-events-auto w-12 h-12 rounded-full glass-panel flex items-center justify-center border-white/10 hover:border-accent-cyan/40 hover:shadow-[0_0_15px_rgba(0,245,255,0.2)] transition-all duration-300 group active:scale-95">
            <span className="material-symbols-outlined text-accent-cyan text-2xl group-hover:rotate-90 transition-transform duration-500">power_settings_new</span>
          </button>
        </div>
      </header>

      {/* Main Boot Canvas */}
      <main className="relative z-10 w-full max-w-4xl flex flex-col items-center justify-center px-4">
        {/* Background Ambient Glows */}
        <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none z-[-1]"></div>
        <div className="fixed bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none z-[-1]"></div>

        {/* System Architecture Metadata (Side Detail) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8">
          <div className="flex flex-col gap-1 border-l-2 border-accent-purple/20 pl-4">
            <span className="font-mono text-[10px] text-accent-purple uppercase tracking-[0.2em]">Kernel</span>
            <span className="font-mono text-xs text-text-secondary">v.2.4.0-luminescent</span>
          </div>
          <div className="flex flex-col gap-1 border-l-2 border-accent-purple/20 pl-4">
            <span className="font-mono text-[10px] text-accent-purple uppercase tracking-[0.2em]">Protocol</span>
            <span className="font-mono text-xs text-text-secondary">TLS_1.3_LUMINA</span>
          </div>
          <div className="flex flex-col gap-1 border-l-2 border-accent-purple/20 pl-4">
            <span className="font-mono text-[10px] text-accent-purple uppercase tracking-[0.2em]">Identity</span>
            <span className="font-mono text-xs text-text-secondary">SATWAT_ID_0x55F2A</span>
          </div>
        </div>

        {/* Terminal Window Container */}
        <div className="w-full max-w-2xl glass-panel rounded-xl overflow-hidden terminal-glow">
          {/* Window Header */}
          <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
              <div className="w-3 h-3 rounded-full bg-accent-green/40"></div>
              <div className="w-3 h-3 rounded-full bg-accent-cyan/40"></div>
            </div>
            <div className="font-mono text-[10px] text-text-secondary/60 tracking-[0.2em] uppercase">SYSTEM CONSOLE — node_01</div>
            <div className="w-10"></div>
          </div>

          {/* Terminal Content */}
          <div className="p-8 font-mono text-sm leading-relaxed space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-accent-green font-bold">satwat@portfolio:~$</span>
              <span className="text-text-primary typing-effect">init user-session...</span>
            </div>
            <div className="fade-in-sequence flex items-center gap-3" style={{ animationDelay: "1.3s" }}>
              <span className="text-accent-green font-bold">satwat@portfolio:~$</span>
              <span className="text-text-primary">connecting to <span className="text-accent-purple">SATWAT.OS</span>...</span>
              <span className="text-accent-cyan ml-auto font-bold">[OK]</span>
            </div>
            <div className="fade-in-sequence flex items-center gap-3" style={{ animationDelay: "1.5s" }}>
              <span className="text-accent-green font-bold">satwat@portfolio:~$</span>
              <span className="text-text-primary">decrypting identity...</span>
              <span className="text-accent-cyan ml-auto font-bold">[OK]</span>
            </div>
            <div className="fade-in-sequence flex items-center gap-3 pt-4" style={{ animationDelay: "1.7s" }}>
              <span className="text-accent-green font-bold">satwat@portfolio:~$</span>
              <div className="flex flex-col">
                <span className="text-text-primary font-bold">system ready.</span>
                <span className="text-[10px] text-text-secondary/40 mt-1">REDIRECT_TOKEN: AUTH_SUCCESS_8832</span>
              </div>
            </div>
            {/* Blinking Cursor */}
            <div className="fade-in-sequence flex items-center gap-3 pt-2" style={{ animationDelay: "1.9s" }}>
              <span className="text-accent-green font-bold">satwat@portfolio:~$</span>
              <div className="w-2 h-5 bg-accent-cyan animate-neon-pulse"></div>
            </div>
          </div>
        </div>

        {/* Proceed Interaction */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <button 
            onClick={handleInitialize}
            className="group relative px-10 py-3 bg-accent-cyan rounded-lg transition-all cursor-pointer active:scale-95 hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]"
          >
            <div className="relative flex items-center gap-3">
              <span className="font-headline text-xs font-bold text-bg-primary tracking-widest uppercase">Initialize Interface</span>
              <span className="material-symbols-outlined text-bg-primary text-sm">login</span>
            </div>
          </button>
          <p className="font-mono text-[10px] text-text-secondary/50 tracking-widest uppercase mb-12">
            Awaiting manual confirmation to sync hardware
          </p>
        </div>
      </main>

      {/* UI Overlay Assets */}
      <div className="fixed bottom-24 left-8 flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity duration-500 z-20">
        <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center border-white/10">
          <span className="material-symbols-outlined text-accent-cyan text-xl">fingerprint</span>
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-[10px] text-accent-purple uppercase tracking-tighter">Biometric Link</span>
          <span className="font-mono text-xs text-text-primary">Verified Identity</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full py-10 bg-bg-primary/40 backdrop-blur-[10px] border-t border-white/5 z-50">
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