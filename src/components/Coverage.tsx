'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const locations = [
    {
        id: 1,
        name: 'Serekunda Market',
        region: 'KMC Region',
        image: '/wim-van-t-einde-ELHzK-UFabY-unsplash.jpg',
        category: 'KMC'
    },
    {
        id: 2,
        name: 'Banjul City',
        region: 'Banjul City',
        image: '/the-gambia-pI_W6zfOXvQ-unsplash.jpg',
        category: 'Banjul'
    },
    {
        id: 3,
        name: 'Brikama Center',
        region: 'West Coast',
        image: '/omoniyi-david-D4GeJLmahy4-unsplash.jpg',
        category: 'West Coast'
    },
    {
        id: 4,
        name: 'Senegambia Bridge',
        region: 'North Bank',
        image: '/kurt-cotoaga-uOgB_xCBT4M-unsplash.jpg',
        category: 'North Bank'
    }
];

const categories = ['All Regions', 'Banjul', 'KMC', 'West Coast', 'North Bank'];

export default function Coverage() {
    return (
        <section className="py-20 px-6  bg-white/95">
            <div className='max-w-7xl mx-auto'>
                <div className=" flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
                            Our Serving Areas
                        </h2>
                        <p className="text-gray-500 max-w-md">
                            We deliver your packages to every corner of The Gambia. Choose your region to see our coverage.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map((cat, i) => (
                            <button
                                key={cat}
                                className={`px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap border transition-all ${i === 0 ? 'bg-secondary text-white border-secondary' : 'bg-white text-gray-600 border-gray-100 hover:border-primary/50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                        <button className="p-2.5 rounded-full bg-gray-50 text-secondary hover:bg-gray-100 transition-all ml-2">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {locations.map((loc) => (
                        <div key={loc.id} className="group relative h-96 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer">
                            <Image
                                src={loc.image}
                                alt={loc.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

                            {/* Text Overlay Content */}
                            <div className="absolute bottom-0 left-0 p-8 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-3xl font-bold text-white mb-2">
                                    {loc.name}
                                </h3>
                                <div className="flex items-center justify-between">
                                    <p className="text-gray-300 font-medium">
                                        {loc.region}
                                    </p>
                                    <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ChevronRight className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <button className="px-8 py-3 bg-white border border-gray-200 text-secondary rounded-full font-bold hover:border-primary transition-all">
                        Explore all destinations
                    </button>
                </div>
            </div>
        </section>
    );
}
