"use client"

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Package, Clock, IndianRupee, ShoppingCart, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

export default function Marketplace() {
  const { items, placeOrder, currentUser } = usePlatformStore();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const activeItems = items.filter(it => it.isActive && it.remainingQuantity > 0);

  const handleOrder = (itemId: string) => {
    const qty = quantities[itemId] || 0;
    if (qty <= 0) return;
    
    try {
      placeOrder(itemId, qty);
      toast({
        title: "Order Placed",
        description: `Successfully requested ${qty} units. Awaiting admin approval.`,
      });
      setQuantities({ ...quantities, [itemId]: 0 });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-10">
          <h1 className="text-4xl font-headline font-black tracking-tight mb-2">Bid Marketplace</h1>
          <p className="text-muted-foreground font-medium">Browse active GeM tender items. Fulfill what you can.</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeItems.map(item => {
            const stockPercent = (item.remainingQuantity / item.totalQuantity) * 100;
            return (
              <Card key={item.id} className="border-none shadow-xl flex flex-col hover:-translate-y-1 transition-transform duration-300">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground">
                      Available Now
                    </span>
                    <span className="text-xs font-bold text-muted-foreground">
                      Deadline: {item.completionTimeDays} Days
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-headline">{item.itemName}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase">
                      <span>Available Capacity</span>
                      <span className="text-primary">{item.remainingQuantity} Units</span>
                    </div>
                    <Progress value={stockPercent} className="h-2" />
                  </div>

                  <div className="bg-secondary/30 p-3 rounded-2xl border border-secondary">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Quality Standards</p>
                    <p className="text-sm font-medium leading-relaxed italic">"{item.qualitySpecs}"</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <IndianRupee className="w-5 h-5 text-primary" />
                    <span className="text-xl font-black">₹{item.pricePerUnit} <span className="text-xs font-bold text-muted-foreground">/ unit</span></span>
                  </div>
                </CardContent>
                <CardFooter className="flex-col gap-4 border-t bg-muted/20 py-6">
                  <div className="w-full flex gap-3">
                    <div className="flex-1">
                      <Input 
                        type="number" 
                        placeholder="Qty" 
                        className="h-11 font-bold text-center"
                        value={quantities[item.id] || ''}
                        onChange={e => setQuantities({ ...quantities, [item.id]: parseInt(e.target.value) })}
                        max={item.remainingQuantity}
                        min={1}
                      />
                    </div>
                    <Button 
                      onClick={() => handleOrder(item.id)} 
                      disabled={!quantities[item.id] || quantities[item.id] <= 0 || quantities[item.id] > item.remainingQuantity}
                      className="flex-[2] h-11 font-bold shadow-lg shadow-primary/20"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" /> Claim Units
                    </Button>
                  </div>
                  {quantities[item.id] > item.remainingQuantity && (
                    <p className="text-[10px] text-destructive flex items-center gap-1 font-bold animate-pulse">
                      <AlertCircle className="w-3 h-3" /> Exceeds available capacity
                    </p>
                  )}
                </CardFooter>
              </Card>
            );
          })}
          
          {activeItems.length === 0 && (
            <div className="col-span-full py-32 text-center">
              <div className="bg-secondary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Marketplace is Empty</h3>
              <p className="text-muted-foreground font-medium">Wait for the admin to publish new bid items.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
