'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Format the message for WhatsApp
        const text = `*New Lead from OD Express Website*%0A%0A` +
            `*Name:* ${formData.name}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Subject:* ${formData.subject}%0A` +
            `*Message:* ${formData.message}`;

        // Redirect to WhatsApp (+220 3591788)
        const whatsappUrl = `https://wa.me/2203591788?text=${text}`;

        // Small delay for UI feedback
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            setIsSubmitting(false);
        }, 800);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    return (
        <section className="py-16 md:py-24 bg-white/95 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-start mb-20">
                    {/* Left Side: Text and Details */}
                    <div className="space-y-10">
                        <div className="space-y-6">
                            <span className="text-primary font-bold tracking-widest text-sm uppercase">/ get in touch /</span>
                            <h2 className="text-4xl md:text-6xl font-bold text-secondary leading-tight">
                                We are always ready to help you and answer your questions
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                                Whether you have a specific delivery request or just want to learn more about our logistics solutions, our team is here to provide the support you need.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-10 pt-6">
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
                    <div className="bg-[#E8E8E8] h-full p-6 md:p-12 rounded-xl border border-gray-100 ">
                        <div className="space-y-6 mb-10">
                            <h3 className="text-3xl font-bold text-secondary">Get In Touch</h3>
                            <p className="text-gray-500">
                                Send us a message and we'll get back to you immediately via WhatsApp.
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-1">
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    placeholder="Full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    id="subject"
                                    type="text"
                                    required
                                    placeholder="Subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400"
                                />
                            </div>
                            <div className="space-y-1">
                                <textarea
                                    id="message"
                                    placeholder="Message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors text-secondary placeholder:text-gray-400 resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex justify-center w-full items-center gap-3 px-8 py-4 bg-secondary text-white rounded-xl font-bold transition-all hover:scale-105 group disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className={`w-2 h-2 bg-primary rounded-full ${isSubmitting ? 'animate-ping' : 'group-hover:animate-pulse'}`}></span>
                                {isSubmitting ? 'Redirecting to WhatsApp...' : 'Send via WhatsApp'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
