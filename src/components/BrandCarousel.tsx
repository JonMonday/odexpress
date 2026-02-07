'use client';

import { useEffect, useState } from 'react';

const brands = [
    { name: 'AfriCell', icon: 'AC' },
    { name: 'Gambia Ports Authority', icon: 'GPA' },
    { name: 'EcoBank', icon: 'EB' },
    { name: 'QCell', icon: 'QC' },
    { name: 'Jollof Market', icon: 'JM' },
    { name: 'GTBank', icon: 'GT' },
    { name: 'Banjul Brewery', icon: 'BB' },
    { name: 'Gamtel', icon: 'GL' }
];

export default function BrandCarousel() {
    return (
        <section className="py-12 bg-white/95 border-b border-gray-50">
            <div className="max-w-7xl mx-auto px-6 overflow-hidden">
                <p className="text-center text-gray-400 text-sm font-bold uppercase tracking-[0.2em] mb-10">
                    Trusted by industry leaders in The Gambia
                </p>

                <div className="relative group">
                    {/* Seamless Scrolling Wrapper */}
                    <div className="flex gap-12 md:gap-24 animate-scroll whitespace-nowrap">
                        {[...brands, ...brands].map((brand, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer group/brand"
                            >
                                <div className="w-10 h-10 bg-secondary/5 rounded-lg flex items-center justify-center font-black text-secondary group-hover/brand:bg-primary/10 group-hover/brand:text-primary transition-colors">
                                    {brand.icon}
                                </div>
                                <span className="text-xl font-bold text-secondary uppercase tracking-tighter">
                                    {brand.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Fades for smooth edges - contained within max-w-7xl */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
                </div>
            </div>

            <style jsx global>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    display: flex;
                    width: max-content;
                    animation: scroll 30s linear infinite;
                }
                .animate-scroll:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
}
