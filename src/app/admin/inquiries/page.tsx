
'use client';

import { INQUIRIES } from '@/lib/db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, Phone, ExternalLink, Calendar, User } from 'lucide-react';
import Link from 'next/link';

export default function InquiriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-headline font-bold text-primary">Buyer Inquiries</h2>
        <p className="text-muted-foreground">Manage leads and communication with potential buyers.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {INQUIRIES.map((inquiry) => (
          <Card key={inquiry.id} className="border-muted hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between bg-secondary/10 rounded-t-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-headline">{inquiry.name}</CardTitle>
                  <Badge className="bg-accent text-accent-foreground">{inquiry.status}</Badge>
                </div>
                <div className="text-sm text-muted-foreground flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  Received on {inquiry.date}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-8">
                  Mark as Read
                </Button>
                <Button size="sm" className="h-8 bg-primary text-white">
                  Reply
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <div className="bg-muted/20 p-4 rounded-lg border border-muted italic font-body">
                  "{inquiry.message}"
                </div>
                <div className="flex flex-wrap gap-4 text-sm font-medium">
                  <div className="flex items-center text-primary">
                    <Mail className="h-4 w-4 mr-2" />
                    {inquiry.email}
                  </div>
                  <div className="flex items-center text-primary">
                    <Phone className="h-4 w-4 mr-2" />
                    {inquiry.phone}
                  </div>
                </div>
              </div>
              
              <div className="bg-white border border-muted rounded-lg p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Interested In</h4>
                <div className="font-headline font-bold text-sm line-clamp-2">{inquiry.propertyName}</div>
                <Button variant="link" asChild className="p-0 h-auto text-primary">
                  <Link href={`/listings/${inquiry.propertyId}`} className="flex items-center text-xs">
                    View Property
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
