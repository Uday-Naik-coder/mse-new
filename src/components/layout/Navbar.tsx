"use client"

import Link from 'next/link';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, ShoppingBag, ClipboardList, Briefcase } from 'lucide-react';

export function Navbar() {
  const { currentUser, logout } = usePlatformStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <Briefcase className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-headline text-xl tracking-tight font-bold">MSE<span className="text-primary"> Aggregator</span></span>
        </Link>

        <div className="flex items-center gap-6">
          {currentUser ? (
            <>
              {currentUser.role === 'admin' ? (
                <>
                  <Link href="/admin/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    <LayoutDashboard className="w-4 h-4" /> Admin Dash
                  </Link>
                  <Link href="/admin/orders" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    <ClipboardList className="w-4 h-4" /> Orders
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/mse/marketplace" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4" /> Marketplace
                  </Link>
                  <Link href="/mse/orders" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    <ClipboardList className="w-4 h-4" /> My Orders
                  </Link>
                </>
              )}
              <div className="h-4 w-px bg-border mx-2" />
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary text-primary uppercase">
                  {currentUser.role}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-destructive hover:bg-destructive/10">
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-md shadow-primary/20">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}