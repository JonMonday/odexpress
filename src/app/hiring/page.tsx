import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Banknote, Map, Zap, Phone } from 'lucide-react';

export default function HiringPage() {
    return (
        <main className="min-h-screen bg-white text-secondary">
            <Header />

            {/* Hero Section for Hiring */}
            <section className="bg-primary py-20 px-6 text-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-6 z-10">
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                            WE ARE <br /><span className="text-secondary">HIRING!</span>
                        </h1>
                        <p className="text-xl font-bold bg-white/10 inline-block px-4 py-2 rounded-lg">
                            Join our Team and Ride with Us
                        </p>
                    </div>
                    <div className="flex-1 relative">
                        <div className="w-80 h-80 bg-white/20 rounded-full absolute -top-10 -right-10 blur-3xl" />
                        <div className="relative text-9-xl font-black opacity-10 select-none">RIDER</div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-6 max-w-4xl mx-auto">
                <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 p-8 md:p-16 space-y-12">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full">
                            <Image src="/favicon.ico" alt="Logo" width={32} height={32} />
                        </div>
                        <h2 className="text-3xl font-extrabold">Delivery Rider</h2>
                        <p className="text-gray-500 max-w-lg mx-auto">
                            OD Express is looking for active and responsible delivery riders to join our team in Gambia.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 bg-muted rounded-2xl space-y-3">
                            <Banknote className="w-8 h-8 text-primary" />
                            <p className="font-bold">Pay: D5,000 Monthly</p>
                        </div>
                        <div className="p-6 bg-muted rounded-2xl space-y-3">
                            <Map className="w-8 h-8 text-primary" />
                            <p className="font-bold">Flexible Routes</p>
                        </div>
                        <div className="p-6 bg-muted rounded-2xl space-y-3">
                            <Zap className="w-8 h-8 text-primary" />
                            <p className="font-bold">Fast-paced work</p>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-100 flex flex-col items-center gap-6">
                        <h3 className="text-xl font-bold">Deliver and Earn on the Go</h3>
                        <div className="flex flex-col md:flex-row gap-4 w-full">
                            <Link href="tel:+2202150303" className="flex-1 flex items-center justify-center gap-3 bg-secondary text-white py-4 rounded-2xl font-bold hover:bg-opacity-90 transition-all">
                                <Phone className="w-5 h-5" /> Call to Apply
                            </Link>
                            <Link href="https://wa.me/2202150303" className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl font-bold hover:bg-opacity-90 transition-all">
                                {/* Whatsapp Icon placeholder */}
                                WhatsApp Us
                            </Link>
                        </div>
                        <p className="text-sm font-bold text-primary">Location: Gambia</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
