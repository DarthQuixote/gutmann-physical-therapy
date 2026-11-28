import logo from '../assets/Logo.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img
          src={logo}
          alt="Trident Performance Therapy background"
          className="h-full w-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/80 to-slate-950/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-16">
        <nav className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Trident Performance Therapy logo" className="h-20 md:h-28 lg:h-32 w-auto object-contain" />
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#AAF0D1]/90">Seattle | Performance Oriented Therapy</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#about"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              About
            </a>
            <a
              href="#contact-form"
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-emerald-600"
            >
              Free Consult Call
            </a>
          </div>
        </nav>

        <div className="mt-16">
          <div className="max-w-2xl">
            <h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Generate POWER. Add DISTANCE. Peak at the RIGHT TIME. Move with CONFIDENCE.
            </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">
              I’m Andrew Gutmann, DPT. I help golfers, runners, cyclists, and strength athletes solve pain, restore movement, and build resilient performance with evidence-based PT.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-600"
              >
                Schedule a performance audit
              </a>
              <a
                href="#athlete-gallery"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-emerald-500 hover:bg-white/10"
              >
                View therapy pathways
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {['DPT', 'Board Certified Specialist', 'TPI Certified', 'DN Certified', 'CSCS'].map((badge) => (
            <div key={badge} className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-gray-200">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
