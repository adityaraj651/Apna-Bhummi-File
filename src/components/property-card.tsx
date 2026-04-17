
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Maximize2, Tag } from 'lucide-react';
import { Property } from '@/lib/types';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl border-muted">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 flex gap-2">
          <Badge className="bg-primary text-primary-foreground font-semibold">{property.propertyType}</Badge>
          {property.status === 'Sold' && <Badge variant="destructive">Sold</Badge>}
        </div>
      </div>
      <CardContent className="p-4 space-y-3">
        <h3 className="font-headline text-xl font-bold truncate group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center text-muted-foreground text-sm">
          <MapPin className="h-4 w-4 mr-1 text-primary shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>
        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center text-primary font-bold">
            <Tag className="h-4 w-4 mr-1" />
            ₹{property.price.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Maximize2 className="h-4 w-4 mr-1" />
            {property.areaSize} {property.areaUnit}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href={`/listings/${property.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
