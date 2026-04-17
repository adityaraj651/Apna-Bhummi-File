
export type PropertyType = 'Residential Plot' | 'Agricultural Land' | 'Commercial Site' | 'Industrial Plot';

export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  areaSize: number;
  areaUnit: string;
  propertyType: PropertyType;
  images: string[];
  features: string[];
  status: 'Available' | 'Sold';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyName: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  status: 'New' | 'Replied' | 'Closed';
}
