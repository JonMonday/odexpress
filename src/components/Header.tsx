'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Search, Facebook, Twitter, Instagram, Linkedin, Github, Menu, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-secondary sticky top-0 z-50">
      <div className="max-w-7xl  mx-auto px-6 py-2 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="OD Express Delivery"
            width={100}
            height={100}
            className="object-contain"
          />
        </Link>

        {/* Bottom Row: Navigation - Desktop */}
        <nav className="hidden md:block py-4">
          <div className="max-w-7xl mx-auto px-6 flex justify-center gap-10 text-[13px] text-gray-400 transition-colors uppercase">
            <Link href="/services" className='hover:text-primary'>Services</Link>
            <Link href="/coverage" className='hover:text-primary'>Coverage</Link>
            <Link href="/about" className='hover:text-primary'>About Us</Link>
            <Link href="/contact" className='hover:text-primary'>Contact</Link>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="sm:hidden border-t border-gray-100 bg-white absolute top-[70px] left-0 w-full shadow-xl">
            <div className="flex flex-col p-6 gap-4">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest text-secondary hover:text-primary transition-colors uppercase py-2 border-b border-gray-50">Home</Link>
              <Link href="/services" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest text-secondary hover:text-primary transition-colors uppercase py-2 border-b border-gray-50">Services</Link>
              <Link href="/coverage" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest text-secondary hover:text-primary transition-colors uppercase py-2 border-b border-gray-50">Coverage</Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest text-secondary hover:text-primary transition-colors uppercase py-2 border-b border-gray-50">About Us</Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest text-secondary hover:text-primary transition-colors uppercase py-2 border-b border-gray-50">Contact</Link>
              <div className="flex items-center gap-6 pt-4 text-gray-400">
                <Link href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-primary transition-colors">
                  <Instagram className="w-4 h-4" />
                </Link>
                <Link href="#" className="hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
        {/* Left: Social Icons - Hidden on very small screens */}
        <div className="hidden md:flex items-center gap-4 text-gray-400">
          <Link href="#" className="hover:text-primary transition-colors">
            <Facebook className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Twitter className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Instagram className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <MessageCircle className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2 -ml-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>


    </header>
  );
}
