import Link from 'next/link';
import { Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white pt-20 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 px-4 md:px-0 text-center md:text-left">
                    {/* Brand Column */}
                    <div className="space-y-6 flex flex-col items-center md:items-start">
                        <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-white">OD<span className="text-primary"> Express</span></span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                            The Gambia's most reliable delivery partner. Bringing speed and safety to your doorstep across all regions.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6 lg:pl-12">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest">Company</h4>
                        <nav className="flex flex-col gap-4 text-sm text-gray-400 font-medium">
                            <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                            <Link href="/services" className="hover:text-primary transition-colors">Our Services</Link>
                            <Link href="/coverage" className="hover:text-primary transition-colors">Service Areas</Link>
                            <Link href="/hiring" className="hover:text-primary transition-colors">Join as Rider</Link>
                        </nav>
                    </div>

                    {/* Support */}
                    <div className="space-y-6 lg:pl-12">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest">Support</h4>
                        <nav className="flex flex-col gap-4 text-sm text-gray-400 font-medium">
                            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Terms of Use</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Tracking</Link>
                        </nav>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest">Get In Touch</h4>
                        <div className="space-y-4 flex flex-col items-center md:items-start">
                            <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
                                <Phone className="w-4 h-4 text-primary" />
                                <span>+220 215 0303</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
                                <Mail className="w-4 h-4 text-primary" />
                                <span>info@odexpress.gm</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} OD Express. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>The Gambia, West Africa</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
