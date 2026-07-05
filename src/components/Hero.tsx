import logo from '../assets/Logo.png';

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-slate-900">
      <div className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <img
          src={logo}
          alt="Logo background"
          className="max-h-[72vh] w-auto object-contain"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/80" />

        <nav className="absolute top-0 left-0 right-0 z-20 px-8 py-6">
          <div className="flex flex-wrap justify-end gap-2">
            <div className="backdrop-blur-md bg-emerald-600 px-3 py-1.5 rounded-full border border-emerald-600">
              <span className="text-white text-sm font-medium">PT, DPT</span>
            </div>
            <div className="backdrop-blur-md bg-emerald-600 px-3 py-1.5 rounded-full border border-emerald-600">
              <span className="text-white text-sm font-medium">OCS</span>
            </div>
            <div className="backdrop-blur-md bg-emerald-600 px-3 py-1.5 rounded-full border border-emerald-600">
              <span className="text-white text-sm font-medium">CSCS</span>
            </div>
            <div className="flex w-full justify-end gap-2">
              <div className="backdrop-blur-md bg-emerald-600 px-3 py-1.5 rounded-full border border-emerald-600">
                <span className="text-white text-sm font-medium">TPI Medical Level 2</span>
              </div>
              <div className="backdrop-blur-md bg-emerald-600 px-3 py-1.5 rounded-full border border-emerald-600">
                <span className="text-white text-sm font-medium">TPI Golf Level 2</span>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <div className="bg-slate-900 py-12 text-center">
        <p className="mx-auto max-w-3xl text-2xl md:text-3xl text-white/90 font-light tracking-wide">
          Rehab to Performance | Seattle, WA
        </p>
      </div>
    </section>
  );
}
