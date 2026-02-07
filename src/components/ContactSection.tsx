'use client';

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="py-24 bg-white/95 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-start mb-20">
                    {/* Left Side: Text and Details */}
                    <div className="space-y-10">
                        <div className="space-y-6">
                            <span className="text-primary font-bold tracking-widest text-sm uppercase">/ get in touch /</span>
                            <h2 className="text-5xl md:text-6xl font-bold text-secondary leading-tight">
                                We are always ready to help you and answer your questions
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                                Whether you have a specific delivery request or just want to learn more about our logistics solutions, our team is here to provide the support you need.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10 pt-6">
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-secondary">Call Center</h3>
                                <p className="text-gray-500 font-medium">+220 215 0303</p>
                                <p className="text-gray-500 font-medium">+220 417 5175</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-secondary">Our Location</h3>
                                <p className="text-gray-500 font-medium">Banjul, The Gambia</p>
                                <p className="text-gray-500 font-medium">West Africa</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-secondary">Email</h3>
                                <p className="text-gray-500 font-medium">info@odexpress.gm</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-secondary">Social network</h3>
                                <div className="flex gap-4">
                                    <Facebook className="w-5 h-5 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                                    <Twitter className="w-5 h-5 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                                    <Instagram className="w-5 h-5 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                                    <Youtube className="w-5 h-5 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="bg-gray-50/50 h-full p-10 md:p-12 rounded-xl border border-gray-100 ">
                        <div className="space-y-6 mb-10">
                            <h3 className="text-3xl font-bold text-secondary">Get In Touch</h3>
                            <p className="text-gray-500">
                                Define your goals and identify areas where OD Express can add value to your business.
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Full name"
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <textarea
                                    placeholder="Message"
                                    rows={4}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400 resize-none"
                                ></textarea>
                            </div>
                            <button className="flex items-center gap-3 px-8 py-4 bg-secondary text-white rounded-xl font-bold hover:bg-black transition-all hover:scale-105 group">
                                <span className="w-2 h-2 bg-primary rounded-full group-hover:animate-pulse"></span>
                                Send a message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
