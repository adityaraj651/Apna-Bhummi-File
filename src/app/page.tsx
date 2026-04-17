
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PropertyCard } from '@/components/property-card';
import { PROPERTIES } from '@/lib/db';
import { Search, MapPin, TrendingUp, ShieldCheck, TreePine, Landmark } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://picsum.photos/seed/land-hero/1920/1080"
          alt="Beautiful landscape"
          fill
          priority
          className="object-cover brightness-[0.4]"
          data-ai-hint="aerial landscape"
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
            The Foundation of Your <br /> 
            <span className="text-accent">Future Starts Here</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-body">
            Apna Bhummi connects you with premium land opportunities across the country. 
            From fertile farmlands to strategic commercial sites.
          </p>
          
          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                className="pl-10 h-12 bg-white text-gray-900 border-none rounded-lg" 
                placeholder="Search by city, district or landmark..." 
              />
            </div>
            <Button size="lg" className="bg-accent text-accent-foreground h-12 px-8 font-bold hover:bg-accent/90">
              <Search className="h-5 w-5 mr-2" />
              Find Land
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Why Choose Apna Bhummi?</h2>
            <div className="h-1 w-20 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-muted hover:shadow-lg transition-all text-center space-y-4">
              <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Verified Listings</h3>
              <p className="text-muted-foreground font-body">Every plot on our platform undergoes a rigorous documentation check for your peace of mind.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white border border-muted hover:shadow-lg transition-all text-center space-y-4">
              <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Investment Insights</h3>
              <p className="text-muted-foreground font-body">We provide future growth potential data and development reports for every listed region.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white border border-muted hover:shadow-lg transition-all text-center space-y-4">
              <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <TreePine className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Natural Connection</h3>
              <p className="text-muted-foreground font-body">Specialized in eco-friendly residential sites and organic-ready agricultural land.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Latest Listings</h2>
              <p className="text-muted-foreground">Handpicked opportunities just for you.</p>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              <Link href="/listings">View All Properties</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4 col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2">
                <Landmark className="h-8 w-8 text-accent" />
                <span className="font-headline text-2xl font-bold">Apna Bhummi</span>
              </div>
              <p className="text-gray-300 font-body max-w-md">
                We are a dedicated land brokerage firm helping you find the perfect piece of earth. 
                Whether it's for investment, agriculture, or your dream home.
              </p>
            </div>
            
            <div>
              <h4 className="font-headline text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 font-body text-gray-300">
                <li><Link href="/listings" className="hover:text-accent transition-colors">Search Land</Link></li>
                <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
                <li><Link href="/admin" className="hover:text-accent transition-colors">Broker Portal</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-headline text-lg font-bold mb-6">Contact Us</h4>
              <ul className="space-y-3 font-body text-gray-300">
                <li>Email: info@apnabhummi.com</li>
                <li>Phone: +91 123 456 7890</li>
                <li>Address: 402, Land Tower, City Center.</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Apna Bhummi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
