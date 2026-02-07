'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white text-secondary">
            <Header />

            {/* Banner Section Inspired by Image */}
            <div className="relative h-[400px] overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <Image
                    src="/abstract_wireframe_globe_design_on_a_white_background_0512.jpg"
                    alt="Contacts Banner"
                    fill
                    className="object-cover grayscale brightness-50"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="text-center space-y-4">
                        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">Contacts</h1>
                        <div className="flex items-center justify-center gap-2 text-white/60 text-sm font-bold uppercase tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>/</span>
                            <span className="text-white">Contacts</span>
                        </div>
                    </div>
                </div>
            </div>

            <ContactSection />
            <Footer />
        </main>
    );
}
