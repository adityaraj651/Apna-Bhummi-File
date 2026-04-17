
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  MessageSquare, 
  Settings, 
  PlusCircle, 
  LogOut,
  Landmark
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'My Listings', href: '/admin/listings', icon: MapIcon },
  { label: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white border-r hidden md:flex flex-col">
        <div className="p-6 flex items-center space-x-2 border-b border-white/10">
          <Landmark className="h-8 w-8 text-accent" />
          <span className="font-headline text-xl font-bold">Apna Bhummi</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all",
                  pathname === item.href 
                    ? "bg-accent text-accent-foreground font-bold shadow-lg" 
                    : "hover:bg-white/10 text-gray-300"
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-white/10">
          <Button asChild variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10">
            <Link href="/">
              <LogOut className="h-5 w-5 mr-3" />
              Exit Portal
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b bg-white flex items-center justify-between px-8">
          <h1 className="font-headline text-lg font-bold">Broker Administration</h1>
          <div className="flex items-center space-x-4">
            <Button asChild className="bg-primary text-white">
              <Link href="/admin/listings/new">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Listing
              </Link>
            </Button>
            <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center font-bold text-xs">
              AD
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
