import Link from "next/link";

export default function Blogs() {
  return (
    <div className="bg-bg-primary text-text-primary font-body selection:bg-accent-cyan/30 selection:text-white min-h-screen flex flex-col">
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
            <Link href="/projects" className="font-headline tracking-tight text-xs uppercase font-bold text-text-secondary hover:text-accent-cyan transition-colors">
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

      <main className="min-h-screen px-6 py-32 md:py-40 max-w-4xl mx-auto flex-grow w-full relative z-10">
        {/* Hero Section / Terminal Header */}
        <section className="mb-20">
          <div className="inline-flex items-center gap-3 bg-surface-container-lowest px-4 py-2 rounded-lg mb-6 border border-white/10">
            <span className="text-tertiary font-mono text-xs">system_directory: /home/satwat/blog</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 flex items-center">
            <span className="text-primary mr-4 font-mono text-4xl md:text-5xl glow-cyan">&gt;</span>
            ls logs<span className="w-4 h-12 md:h-16 bg-primary ml-2 terminal-cursor shadow-[0_0_15px_rgba(0,245,255,0.8)]"></span>
          </h1>
          <p className="text-text-secondary max-w-xl text-lg font-light leading-relaxed">
            Technical dissections, neural architecture logs, and optimization fragments retrieved from active memory buffers.
          </p>
        </section>

        {/* Blog Feed */}
        <div className="flex flex-col gap-8">
          {/* Blog Card 01: Low Latency RAG */}
          <article className="glass-card glow-hover rounded-xl p-8 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-20 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] rounded-full -mr-16 -mt-16 transition-colors"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative">
              <h2 className="font-mono text-xl text-primary group-hover:text-terminal-glow transition-all">
                low-latency-rag-pipelines.py
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary py-1 px-3 bg-white/5 rounded-full border border-white/5">
                RETRIEVED: 2024-05-18
              </span>
            </div>
            <p className="text-text-secondary mb-8 leading-relaxed max-w-2xl font-body">
              Architecting high-throughput Retrieval-Augmented Generation systems. A deep dive into vector database sharding, caching strategies, and why your context window is probably leaking performance.
            </p>
            <div className="flex items-center justify-between mt-auto relative">
              <div className="flex gap-2">
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#AI-Infra</span>
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#Python</span>
              </div>
              <button className="flex items-center gap-2 text-tertiary font-mono group-hover:drop-shadow-[0_0_8px_rgba(34,255,136,0.4)] transition-all duration-300 cursor-pointer">
                <span className="opacity-70">&gt;</span>
                <span className="uppercase tracking-widest text-xs font-bold">cat read_more</span>
              </button>
            </div>
          </article>

          {/* Blog Card 02: Neural Networks from Scratch */}
          <article className="glass-card glow-hover rounded-xl p-8 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 blur-[60px] rounded-full -mr-16 -mt-16 transition-colors"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative">
              <h2 className="font-mono text-xl text-primary group-hover:text-terminal-glow transition-all">
                numpy-neural-nets-from-zero.ipynb
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary py-1 px-3 bg-white/5 rounded-full border border-white/5">
                RETRIEVED: 2024-04-30
              </span>
            </div>
            <p className="text-text-secondary mb-8 leading-relaxed max-w-2xl font-body">
              Forget PyTorch for a moment. Understanding backpropagation by implementing multi-layer perceptrons using only linear algebra primitives. Pure math, zero abstractions.
            </p>
            <div className="flex items-center justify-between mt-auto relative">
              <div className="flex gap-2">
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#ML-Fundamentals</span>
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#Math</span>
              </div>
              <button className="flex items-center gap-2 text-tertiary font-mono group-hover:drop-shadow-[0_0_8px_rgba(34,255,136,0.4)] transition-all duration-300 cursor-pointer">
                <span className="opacity-70">&gt;</span>
                <span className="uppercase tracking-widest text-xs font-bold">cat read_more</span>
              </button>
            </div>
          </article>

          {/* Blog Card 03: Bare-Metal AI */}
          <article className="glass-card glow-hover rounded-xl p-8 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 blur-[60px] rounded-full -mr-16 -mt-16 transition-colors"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative">
              <h2 className="font-mono text-xl text-primary group-hover:text-terminal-glow transition-all">
                bare-metal-ai-2gb-limit.c
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary py-1 px-3 bg-white/5 rounded-full border border-white/5">
                RETRIEVED: 2024-03-22
              </span>
            </div>
            <p className="text-text-secondary mb-8 leading-relaxed max-w-2xl font-body">
              Optimizing inference for edge devices. Techniques for 4-bit quantization, memory-mapped weights, and manual heap management to fit LLMs into extremely constrained hardware environments.
            </p>
            <div className="flex items-center justify-between mt-auto relative">
              <div className="flex gap-2">
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#Embedded</span>
                <span className="text-[10px] font-mono text-secondary px-2 py-0.5 border border-secondary/30 rounded bg-secondary/5">#Optimization</span>
              </div>
              <button className="flex items-center gap-2 text-tertiary font-mono group-hover:drop-shadow-[0_0_8px_rgba(34,255,136,0.4)] transition-all duration-300 cursor-pointer">
                <span className="opacity-70">&gt;</span>
                <span className="uppercase tracking-widest text-xs font-bold">cat read_more</span>
              </button>
            </div>
          </article>
        </div>

        {/* Terminal Interaction Simulation */}
        <div className="mt-20 p-6 rounded-xl bg-surface-container-lowest border border-white/5 font-mono text-sm overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-primary text-terminal-glow">satwat@portfolio</span>
            <span className="text-text-secondary">:</span>
            <span className="text-secondary">~/blog</span>
            <span className="text-text-secondary">$</span>
            <span className="text-white">grep -r &quot;latency&quot; .</span>
          </div>
          <div className="text-text-secondary/60 leading-relaxed italic space-y-1">
            <div className="flex gap-2">
              <span className="text-tertiary/60 min-w-max">./rag-pipelines.py:</span>
              <span>...achieved &lt;150ms P99 latency across all nodes...</span>
            </div>
            <div className="flex gap-2">
              <span className="text-tertiary/60 min-w-max">./bare-metal.c:</span>
              <span>...manual memory allocation reduces latency overhead by 40%...</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="text-primary text-terminal-glow">satwat@portfolio</span>
            <span className="text-text-secondary">:</span>
            <span className="text-secondary">~/blog</span>
            <span className="text-text-secondary">$</span>
            <span className="w-2 h-4 bg-primary terminal-cursor"></span>
          </div>
        </div>
      </main>

      {/* Footer */}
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