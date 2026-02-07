import Link from 'next/link';
import { Search, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      {/* Top Row: Socials, Logo, Search */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Left: Social Icons */}
        <div className="flex items-center gap-4 text-gray-400">
          <Link href="#" className="hover:text-primary transition-colors">
            <Facebook className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors font-bold text-xs">g+</Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Twitter className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <div className="w-4 h-4 flex items-center justify-center font-black text-[10px] leading-none border border-current rounded-xs">v</div>
          </Link>
        </div>

        {/* Center: Brand Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span className="text-3xl font-bold text-secondary tracking-tight">
            OD Express
          </span>
        </Link>

        {/* Right: Search Bar */}
        {/* <div className="relative group">
          <input
            type="text"
            placeholder="I'm searching for..."
            className="pl-4 pr-10 py-2 w-64 rounded-full border border-gray-200 text-sm italic text-gray-400 focus:outline-none focus:border-primary focus:text-secondary bg-gray-50/50 transition-all"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-primary transition-colors cursor-pointer" />
        </div> */}
      </div>

      {/* Bottom Row: Navigation */}
      <nav className="border-t border-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-center gap-10">
          <Link href="/" className="text-[13px] font-bold tracking-[0.2em] text-secondary hover:text-primary transition-colors uppercase">Home</Link>
          <Link href="/services" className="text-[13px] font-bold tracking-[0.2em] text-secondary hover:text-primary transition-colors uppercase">Services</Link>
          <Link href="/coverage" className="text-[13px] font-bold tracking-[0.2em] text-secondary hover:text-primary transition-colors uppercase">Coverage</Link>
          <Link href="/about" className="text-[13px] font-bold tracking-[0.2em] text-secondary hover:text-primary transition-colors uppercase">About Us</Link>
          <Link href="/contact" className="text-[13px] font-bold tracking-[0.2em] text-secondary hover:text-primary transition-colors uppercase">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
