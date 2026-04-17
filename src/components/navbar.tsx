
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, Menu, X, Landmark } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Landmark className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">Apna Bhummi</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/listings" className="text-sm font-medium hover:text-primary transition-colors">Find Land</Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About Us</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
            <Button asChild variant="default" className="bg-primary text-white">
              <Link href="/admin">Broker Login</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden absolute w-full bg-background border-b transition-all duration-300",
        isOpen ? "max-h-screen py-4 block" : "max-h-0 hidden overflow-hidden"
      )}>
        <div className="flex flex-col space-y-4 px-4 pb-4">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-sm font-medium">Home</Link>
          <Link href="/listings" onClick={() => setIsOpen(false)} className="text-sm font-medium">Find Land</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-sm font-medium">About Us</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-sm font-medium">Contact</Link>
          <Button asChild className="w-full">
            <Link href="/admin">Broker Login</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
