import { useState } from "react";

import AthleteDetailPage from "./AthleteDetailPage";
import IronFinish from "../assets/IronFinish.JPG";
import Cycle from "../assets/Cycle.JPG";

interface AthleteCard {
    id: string;
    title: string;
    goal: string;
    credentials: string;
    imageUrl: string;
}

const athletes: AthleteCard[] = [
    {
        id: "golf",
        title: "GOLF",
        goal: "Regain control of your swing with pain-free movement.",
        credentials:
            "Golf-specific physical therapy, core stability, and L5-S1 protection for consistent, injury-resistant distance.",
        imageUrl:
            "https://images.pexels.com/photos/1409006/pexels-photo-1409006.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: "run",
        title: "RUN",
        goal: "Move through your next run with less pain and more power.",
        credentials:
            "Running rehab, gait and strength coaching by a sports physical therapist to keep you moving farther and faster.",
        imageUrl: IronFinish,
    },
    {
        id: "bike",
        title: "BIKE",
        goal: "Ride stronger with better position and less strain.",
        credentials:
            "Cycling-focused physical therapy plus fit-informed movement coaching for improved comfort and performance.",
        imageUrl: Cycle,
    },
    {
        id: "strength",
        title: "STRENGTH",
        goal: "Build resilient strength that protects your body over time.",
        credentials:
            "Evidence-based rehab and strength programs designed to support athletic performance and injury prevention.",
        imageUrl:
            "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
];

export default function AthleteGallery() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [selectedAthlete, setSelectedAthlete] = useState<string | null>(null);

    return (
        <>
            <section id="athlete-gallery" className="py-24 px-4 md:px-8 bg-slate-950 text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 max-w-3xl">
                        <p className="text-sm uppercase tracking-[0.3em] text-[#AAF0D1]">
                            Performance PT services
                        </p>
                        <h2 className="mt-4 text-5xl md:text-6xl font-bold">
                            Clinical physical therapy pathways built for athletes.
                        </h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Therapy that integrates sport-specific assessment, injury recovery, and performance planning so you can return stronger.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        {athletes.map((athlete) => (
                            <article
                                key={athlete.id}
                                onClick={() => setSelectedAthlete(athlete.id)}
                                onMouseEnter={() => setHoveredId(athlete.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/20 transition-transform duration-500 hover:-translate-y-1"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <img
                                        src={athlete.imageUrl}
                                        alt={athlete.title}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                                    <span className="absolute left-5 top-5 rounded-full bg-[#AAF0D1]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#AAF0D1]">
                                        {athlete.title}
                                    </span>
                                </div>

                                <div className="space-y-5 p-8">
                                    <h3 className="text-2xl font-semibold text-white">{athlete.goal}</h3>
                                    <p className="text-gray-300 leading-relaxed">{athlete.credentials}</p>
                                    <button
                                        className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-600"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedAthlete(athlete.id);
                                        }}
                                    >
                                        Book evaluation
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {selectedAthlete && (
                <AthleteDetailPage
                    athleteId={selectedAthlete}
                    onClose={() => setSelectedAthlete(null)}
                />
            )}
        </>
    );
}
