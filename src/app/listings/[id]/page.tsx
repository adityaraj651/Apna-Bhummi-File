
'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { PROPERTIES } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Maximize2, Tag, Calendar, CheckCircle2, ChevronLeft, Send, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const property = PROPERTIES.find((p) => p.id === id);
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });

  if (!property) return <div className="p-10 text-center">Property not found.</div>;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "Our broker will contact you shortly regarding this property.",
    });
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background pb-20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <Link href="/listings" className="flex items-center text-primary font-medium mb-6 hover:underline">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-primary">{property.propertyType}</Badge>
                <Badge variant="outline" className="border-primary text-primary">Status: {property.status}</Badge>
              </div>
              <h1 className="font-headline text-3xl md:text-5xl font-bold">{property.title}</h1>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                {property.location}
              </div>
            </div>

            {/* Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative aspect-video md:col-span-2 rounded-2xl overflow-hidden border border-muted shadow-sm">
                <Image src={property.images[0]} alt={property.title} fill className="object-cover" />
              </div>
              {property.images.slice(1).map((img, i) => (
                <div key={i} className="relative aspect-video rounded-2xl overflow-hidden border border-muted shadow-sm">
                  <Image src={img} alt={`${property.title} ${i + 2}`} fill className="object-cover" />
                </div>
              ))}
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-muted text-center space-y-1">
                <Tag className="h-5 w-5 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground uppercase">Price</p>
                <p className="font-bold">₹{(property.price / 100000).toFixed(1)}L</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-muted text-center space-y-1">
                <Maximize2 className="h-5 w-5 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground uppercase">Area</p>
                <p className="font-bold">{property.areaSize} {property.areaUnit}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-muted text-center space-y-1">
                <Calendar className="h-5 w-5 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground uppercase">Listed</p>
                <p className="font-bold">{property.createdAt}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-muted text-center space-y-1">
                <CheckCircle2 className="h-5 w-5 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground uppercase">Type</p>
                <p className="font-bold">{property.propertyType.split(' ')[0]}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-2xl font-bold border-b pb-2">Description</h2>
              <p className="text-lg leading-relaxed text-muted-foreground font-body whitespace-pre-line">
                {property.description}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline text-2xl font-bold border-b pb-2">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-center bg-secondary/20 p-3 rounded-lg border border-secondary/50">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-primary" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky Sidebar Inquiry Form */}
          <div className="space-y-6">
            <Card className="sticky top-24 border-muted shadow-lg">
              <CardHeader className="bg-primary text-white rounded-t-xl">
                <CardTitle className="font-headline flex items-center">
                  <Send className="h-5 w-5 mr-2" />
                  Request Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Full Name</label>
                    <Input 
                      required 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      placeholder="Your name" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Email Address</label>
                    <Input 
                      type="email" 
                      required 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      placeholder="your@email.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Phone Number</label>
                    <Input 
                      required 
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Your Message</label>
                    <Textarea 
                      rows={4} 
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      placeholder="I would like to know more about this land..." 
                    />
                  </div>
                  <Button type="submit" className="w-full bg-accent text-accent-foreground font-bold hover:bg-accent/90">
                    Send Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="border-muted bg-secondary/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-primary" />
                  Direct Contact
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">Main Office:</span>
                    <span className="font-bold">+91 98765 43210</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-bold underline text-primary">sales@apnabhummi.com</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
