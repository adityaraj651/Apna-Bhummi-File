
'use client';

import { PROPERTIES } from '@/lib/db';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit2, Trash2, Eye, MoreVertical } from 'lucide-react';
import Link from 'next/link';

export default function AdminListingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Land Inventory</h2>
          <p className="text-muted-foreground">Manage your current real estate portfolio.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-muted shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary/20">
            <TableRow>
              <TableHead className="font-bold">Property Details</TableHead>
              <TableHead className="font-bold">Type</TableHead>
              <TableHead className="font-bold">Location</TableHead>
              <TableHead className="font-bold">Price</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PROPERTIES.map((property) => (
              <TableRow key={property.id} className="hover:bg-muted/50 transition-colors">
                <TableCell>
                  <div className="font-bold">{property.title}</div>
                  <div className="text-xs text-muted-foreground">{property.areaSize} {property.areaUnit}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{property.propertyType}</Badge>
                </TableCell>
                <TableCell className="max-w-[200px] truncate">
                  {property.location}
                </TableCell>
                <TableCell className="font-bold">
                  ₹{property.price.toLocaleString('en-IN')}
                </TableCell>
                <TableCell>
                  <Badge className={property.status === 'Available' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                    {property.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/listings/${property.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
