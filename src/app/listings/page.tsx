
'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { PropertyCard } from '@/components/property-card';
import { PROPERTIES } from '@/lib/db';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { PropertyType } from '@/lib/types';

export default function ListingsPage() {
  const [search, setSearch] = useState('');
  const [propertyType, setPropertyType] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(30000000);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchesSearch = p.location.toLowerCase().includes(search.toLowerCase()) || 
                            p.title.toLowerCase().includes(search.toLowerCase());
      const matchesType = propertyType === 'all' || p.propertyType === propertyType;
      const matchesPrice = p.price <= maxPrice;
      return matchesSearch && matchesType && matchesPrice;
    });
  }, [search, propertyType, maxPrice]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full md:w-80 space-y-8 bg-white p-6 rounded-2xl border border-muted h-fit sticky top-24">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-xl font-bold flex items-center">
                <SlidersHorizontal className="h-5 w-5 mr-2 text-primary" />
                Filters
              </h2>
              <button 
                onClick={() => {
                  setSearch('');
                  setPropertyType('all');
                  setMaxPrice(30000000);
                }}
                className="text-xs text-primary font-bold uppercase tracking-wider hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="space-y-2">
              <Label className="font-bold">Location Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Enter city or area..." 
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold">Property Type</Label>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Residential Plot">Residential Plot</SelectItem>
                  <SelectItem value="Agricultural Land">Agricultural Land</SelectItem>
                  <SelectItem value="Commercial Site">Commercial Site</SelectItem>
                  <SelectItem value="Industrial Plot">Industrial Plot</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <Label className="font-bold">Max Price (₹)</Label>
                <span className="text-sm font-medium text-primary">₹{(maxPrice / 1000000).toFixed(1)}M</span>
              </div>
              <Slider 
                value={[maxPrice]} 
                onValueChange={(val) => setMaxPrice(val[0])}
                max={30000000} 
                step={500000} 
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₹0</span>
                <span>₹30M+</span>
              </div>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="flex-1 space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-headline text-2xl font-bold">
                {filteredProperties.length} Properties Found
              </h1>
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                {filteredProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="font-headline text-xl font-bold">No land found matching your criteria</h2>
                <p className="text-muted-foreground max-w-sm">Try adjusting your filters or search terms to see more results.</p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
