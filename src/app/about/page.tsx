import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />

            <section className="py-20 px-6 max-w-7xl mx-auto lg:flex gap-16 items-center">
                <div className="flex-1 space-y-8">
                    <p className="text-primary font-bold tracking-widest uppercase">About OD Express</p>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-secondary leading-tight">
                        Connecting Gambia <br /> Through <span className="text-primary">Reliable</span> Logistics
                    </h1>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Founded with a mission to simplify logistics in The Gambia, OD Express
                        has grown into the most trusted delivery partner for individuals and businesses alike.
                    </p>
                    <div className="grid grid-cols-2 gap-8 py-6">
                        <div>
                            <p className="text-4xl font-black text-secondary">99%</p>
                            <p className="text-gray-400 font-medium">On-time Delivery</p>
                        </div>
                        <div>
                            <p className="text-4xl font-black text-secondary">24/7</p>
                            <p className="text-gray-400 font-medium">Customer Support</p>
                        </div>
                    </div>
                    <button className="px-10 py-4 bg-secondary text-white rounded-full font-bold hover:bg-opacity-90 transition-all shadow-xl shadow-secondary/20">
                        Learn Our Story
                    </button>
                </div>

                <div className="flex-1 mt-16 lg:mt-0 relative">
                    <div className="aspect-square bg-muted rounded-[4rem] flex items-center justify-center overflow-hidden">
                        {/* Placeholder for about image - maybe a group photo or office */}
                        <div className="text-6xl font-black text-primary opacity-10">OD EXPRESS</div>
                    </div>
                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50">
                        <p className="text-sm font-bold text-secondary">"Fastest in Gambia"</p>
                        <p className="text-xs text-gray-400 mt-1">Gambia Delivery Awards 2025</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
