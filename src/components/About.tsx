import { Award, Bike, Mountain } from 'lucide-react';
import Rainier from '../assets/Rainier.jpeg';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/30">
              <img
                src={Rainier}
                alt="Running athlete near Mt. Rainier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-3xl bg-[#0f172a]/95 p-6 border border-white/10 shadow-2xl shadow-black/40 max-w-xs">
              <p className="text-sm font-semibold text-white">Completed Full Ironman</p>
              <p className="text-xs text-gray-400 mt-1">Half-Ironman Complete | Summited Mt. Rainier</p>
            </div>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Meet your physical therapist
            </h2>

            <div className="space-y-6 text-gray-300">
              <div className="rounded-3xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl">
                <h3 className="font-bold text-lg mb-2 text-white flex items-center gap-2">
                  <Mountain className="w-5 h-5 text-[#AAF0D1]" />
                  The Roots
                </h3>
                <p className="leading-relaxed text-gray-300">
                  Born and raised in Washington State, deeply connected to the Pacific Northwest outdoor lifestyle and athlete community.
                </p>
              </div>

              <div className="rounded-3xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl">
                <h3 className="font-bold text-lg mb-2 text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#AAF0D1]" />
                  The Training
                </h3>
                <p className="leading-relaxed text-gray-300">
                  <strong>B.S. in Physiology</strong> from University of Arizona
                  <br />
                  <strong>Doctor of Physical Therapy</strong> from High Point University, NC
                </p>
              </div>

              <div className="rounded-3xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl">
                <h3 className="font-bold text-lg mb-2 text-white">
                  The Clinical Edge
                </h3>
                <p className="leading-relaxed text-gray-300 mb-3">
                  <strong>Orthopedic Residency</strong> at University of Washington
                  <br />
                  <strong>Board-Certified OCS Candidate</strong>
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <div className="rounded-full border border-[#AAF0D1]/30 bg-[#AAF0D1]/10 px-3 py-1.5 text-sm text-white">
                    <Bike className="inline-block w-4 h-4 text-[#AAF0D1] mr-2" />
                    Bike Fit Expert
                  </div>
                  <div className="rounded-full border border-[#AAF0D1]/30 bg-[#AAF0D1]/10 px-3 py-1.5 text-sm text-white">
                    <Award className="inline-block w-4 h-4 text-[#AAF0D1] mr-2" />
                    TPI Level 1
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl">
                <h3 className="font-bold text-lg mb-2 text-white">
                  The Athlete Perspective
                </h3>
                <p className="leading-relaxed text-gray-300">
                  Recently completed a Full Ironman and stays active as a golfer, hiker, and endurance athlete. That perspective informs every plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
