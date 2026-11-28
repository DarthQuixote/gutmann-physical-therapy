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
              <p className="text-sm uppercase tracking-[0.3em] text-[#AAF0D1]/90">Trident Performance Therapy</p>
              <p className="text-xs text-gray-300">Clinical PT for athletes</p>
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
              Book Evaluation
            </a>
          </div>
        </nav>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#AAF0D1]">Seattle | Athlete-first therapy</p>
            <h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Clinical physical therapy for athletes who want to move strong, pain-free, and perform better.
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

          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#AAF0D1]">Service</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">PT + Performance</h2>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-gray-200 border border-white/10">Local</span>
            </div>

            <div className="mt-8 grid gap-4">
              {[
                {
                  title: 'Assess',
                  description:
                    'Movement analysis, joint screening, and sport-specific strength testing to identify the root cause of pain.',
                },
                {
                  title: 'Treat',
                  description:
                    'Targeted manual therapy and progressive exercise plans to reduce pain, improve mechanics, and restore confidence.',
                },
                {
                  title: 'Perform',
                  description:
                    'Personalized training and rehab roadmaps to help you return to sport stronger and more resilient.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl bg-slate-900/70 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#AAF0D1]">{item.title}</p>
                  <p className="mt-3 text-base leading-relaxed text-gray-200">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {['DPT', 'Board Certified Specialist', 'CSCS', 'TPI Medical Level 2'].map((badge) => (
            <div key={badge} className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-gray-200">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
