
import { Property, Inquiry } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Lush Green Residential Plot in Valley View',
    description: 'Perfect for building your dream home away from the city hustle. This plot offers panoramic mountain views and clean air.',
    location: 'Dharamshala, Himachal Pradesh',
    price: 4500000,
    areaSize: 2400,
    areaUnit: 'sq ft',
    propertyType: 'Residential Plot',
    images: ['https://picsum.photos/seed/land1/800/600', 'https://picsum.photos/seed/land2/800/600'],
    features: ['Mountain View', 'Water Access', 'Electricity Available'],
    status: 'Available',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Fertile Agricultural Farmland',
    description: 'Highly fertile soil suitable for multiple crops. Located in a high-yield zone with excellent irrigation facilities.',
    location: 'Nashik, Maharashtra',
    price: 8500000,
    areaSize: 2.5,
    areaUnit: 'acres',
    propertyType: 'Agricultural Land',
    images: ['https://picsum.photos/seed/land3/800/600'],
    features: ['Borewell', 'Fenced', 'Highway Proximity'],
    status: 'Available',
    createdAt: '2024-02-10',
  },
  {
    id: '3',
    title: 'Commercial Site at Junction Point',
    description: 'Prime location for a retail outlet or commercial complex. High footfall area with excellent connectivity.',
    location: 'Sector 62, Gurgaon',
    price: 25000000,
    areaSize: 5000,
    areaUnit: 'sq ft',
    propertyType: 'Commercial Site',
    images: ['https://picsum.photos/seed/land4/800/600'],
    features: ['Corner Plot', '30ft Road', 'Main Market'],
    status: 'Available',
    createdAt: '2024-03-01',
  }
];

export const INQUIRIES: Inquiry[] = [
  {
    id: '1',
    propertyId: '1',
    propertyName: 'Lush Green Residential Plot in Valley View',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 9876543210',
    message: 'I am interested in this plot. Is the price negotiable?',
    date: '2024-03-05',
    status: 'New',
  }
];
