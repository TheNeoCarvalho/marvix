"use client";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_85%_-10%,rgba(27,95,234,0.35),transparent_60%),radial-gradient(700px_500px_at_-10%_110%,rgba(82,181,117,0.18),transparent_55%),linear-gradient(180deg,#04132f_0%,#08255e_100%)] text-white pt-[190px] pb-[140px] max-md:pt-[150px] max-md:pb-[100px]">
      {/* background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative w-[min(1140px,92%)] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-[60px] items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-marvix-green-soft px-4 py-2 rounded-full border border-marvix-green/35 bg-marvix-green/10 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-marvix-green shadow-[0_0_10px_#52b575]" />
            Solution Tech · B2B
          </span>
          <h1 className="text-[clamp(2.6rem,5.2vw,4.1rem)] font-bold leading-[1.08] tracking-tight mb-6">
            Acelere processos.
            <br />
            <span className="bg-gradient-to-r from-marvix-green to-[#7ec898] bg-clip-text text-transparent">
              Multiplique resultados.
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-[520px] mb-10 font-light">
            Soluções tecnológicas precisas para empresas que buscam eficiência operacional e
            progressão de capital. Sem ruído, sem distração — só resultado.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold bg-marvix-green text-marvix-navy-deep shadow-[0_8px_24px_rgba(82,181,117,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(82,181,117,0.45)] transition-all"
            >
              Começar agora
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center rounded-full px-6 py-3.5 font-semibold text-white border border-white/25 hover:bg-white/[0.06] transition-colors"
            >
              Conhecer serviços
            </a>
          </div>
        </div>

        <div className="relative" aria-hidden="true">
          <div className="rounded-3xl p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-sm shadow-[0_30px_80px_rgba(0,0,0,0.35)] max-md:p-6">
            <div className="flex justify-between items-baseline mb-6">
              <strong className="font-semibold text-base">Progressão de capital</strong>
              <span className="text-marvix-green font-bold">+164%</span>
            </div>

            <div className="flex items-end gap-3.5 h-[180px]">
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-blue to-marvix-blue/25 origin-bottom animate-grow h-[34%]" style={{ animationDelay: "0.1s" }} />
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-blue to-marvix-blue/25 origin-bottom animate-grow h-[48%]" style={{ animationDelay: "0.2s" }} />
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-blue to-marvix-blue/25 origin-bottom animate-grow h-[42%]" style={{ animationDelay: "0.3s" }} />
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-green to-marvix-green/25 origin-bottom animate-grow h-[62%]" style={{ animationDelay: "0.4s" }} />
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-green to-marvix-green/25 origin-bottom animate-grow h-[74%]" style={{ animationDelay: "0.5s" }} />
              <div className="flex-1 rounded-t-lg bg-gradient-to-b from-marvix-green to-marvix-green/25 origin-bottom animate-grow h-[90%]" style={{ animationDelay: "0.6s" }} />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-7">
              <div className="rounded-2xl p-4 bg-white/5 border border-white/10">
                <b className="block text-xl font-bold">3.2x</b>
                <small className="text-white/60 text-xs">ROI médio dos clientes</small>
              </div>
              <div className="rounded-2xl p-4 bg-white/5 border border-white/10">
                <b className="block text-xl font-bold">-41%</b>
                <small className="text-white/60 text-xs">Tempo de processos</small>
              </div>
            </div>
          </div>

          <div className="absolute -top-6 -left-8 max-md:-left-2 flex items-center gap-2.5 bg-white text-slate-900 rounded-2xl p-3 shadow-[0_18px_44px_rgba(4,19,47,0.4)] text-sm font-semibold animate-floaty" style={{ animationDelay: "0s" }}>
            <span className="w-8 h-8 rounded-lg grid place-items-center bg-marvix-green/15 text-marvix-green">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 7l-8.5 8.5-5-5L2 17" />
                <path d="M16 7h6v6" />
              </svg>
            </span>
            Crescimento contínuo
          </div>

          <div className="absolute -bottom-5 -right-5 max-md:-right-1 flex items-center gap-2.5 bg-white text-slate-900 rounded-2xl p-3 shadow-[0_18px_44px_rgba(4,19,47,0.4)] text-sm font-semibold animate-floaty" style={{ animationDelay: "2.5s" }}>
            <span className="w-8 h-8 rounded-lg grid place-items-center bg-marvix-blue/10 text-marvix-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            Processos acelerados
          </div>
        </div>
      </div>

    </section>
  );
}
