import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import BrandCarousel from './BrandCarousel';

export default function Hero() {
    return (
        <section className="relative px-6 py-12 md:py-24 overflow-hidden">
            {/* Background elements wrapper - spans full width */}
            <div className="absolute inset-0 pointer-events-none -z-10 bg-[#d3d0d0]">
            </div>

            <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
                <div className="flex-1 space-y-10 z-10">
                    <h1 className="text-5xl md:text-7xl font-bold text-secondary leading-[1.1]">
                        Fast & Reliable <br />
                        <span className="relative">
                            Delivery
                            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="#ff7e00" strokeWidth="4" fill="transparent" />
                            </svg>
                        </span>
                        {" "}Across <br />
                        The Gambia
                    </h1>

                    <p className="text-gray-500 text-lg max-w-xl leading-relaxed">
                        Realize your business goals with our unique delivery experience.
                        We provide pick-ups and package delivery services across the country,
                        ensuring your goods reach their destination safely and on time.
                    </p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link
                            href="https://wa.me/2202150303"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-4 bg-primary text-white rounded-full font-bold shadow-xl shadow-primary/20 hover:bg-orange-600 transition-all hover:scale-105 inline-block text-center"
                        >
                            Book a Pick-up
                        </Link>
                    </div>
                </div>

                <div className="flex-1 w-full lg:w-auto relative">
                    <div className="relative w-full h-[400px] md:h-[600px]  overflow-hidden  group">
                        <Image
                            // src="/abstract_wireframe_globe_design_on_a_white_background_0512.jpg"
                            src="/3699591.jpg"
                            alt="OD Express Delivery"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            priority
                        />

                    </div>
                </div>
            </div>
            <BrandCarousel />
        </section>
    );
}
