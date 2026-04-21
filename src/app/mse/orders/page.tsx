"use client"

import { Navbar } from '@/components/layout/Navbar';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ClipboardList, Clock, IndianRupee, Ban, History } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function MseOrders() {
  const { orders, cancelOrder, currentUser } = usePlatformStore();
  const { toast } = useToast();

  if (!currentUser) return null;

  const myOrders = orders.filter(o => o.mseId === currentUser.id);

  const handleCancel = (id: string) => {
    cancelOrder(id);
    toast({
      title: "Order Cancelled",
      description: "Item capacity has been released back to marketplace.",
    });
  };

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'pending': return { color: 'bg-yellow-100 text-yellow-700', label: 'Pending Approval' };
      case 'approved': return { color: 'bg-blue-100 text-blue-700', label: 'Manufacturing' };
      case 'rejected': return { color: 'bg-red-100 text-red-700', label: 'Rejected' };
      case 'completed': return { color: 'bg-green-100 text-green-700', label: 'Delivered' };
      default: return { color: 'bg-gray-100', label: status };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-headline font-black tracking-tight mb-2">My Fulfillments</h1>
            <p className="text-muted-foreground font-medium">Track your active orders and delivery timelines.</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-xl shadow-primary/5 border flex items-center gap-4">
             <div className="text-center">
               <p className="text-[10px] font-bold text-muted-foreground uppercase">Active Orders</p>
               <p className="text-xl font-black text-primary">{myOrders.filter(o => o.status === 'approved').length}</p>
             </div>
             <div className="w-px h-8 bg-border" />
             <div className="text-center">
               <p className="text-[10px] font-bold text-muted-foreground uppercase">Pending</p>
               <p className="text-xl font-black text-accent">{myOrders.filter(o => o.status === 'pending').length}</p>
             </div>
          </div>
        </header>

        <div className="space-y-6">
          {myOrders.map(order => {
            const status = getStatusInfo(order.status);
            return (
              <Card key={order.id} className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="w-2 bg-primary" />
                  <CardHeader className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                        <History className="w-3 h-3" /> Ordered on {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-headline mb-1">{order.itemName}</CardTitle>
                    <CardDescription className="font-medium italic text-xs">
                      {order.qualitySpecsSnapshot}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="flex-[1.5] py-6 flex flex-wrap gap-8 items-center bg-muted/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                        <ClipboardList className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Quantity</p>
                        <p className="text-lg font-black">{order.quantity} Units</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                        <IndianRupee className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Total Value</p>
                        <p className="text-lg font-black text-primary">₹{(order.quantity * order.priceAtOrder).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                        <Clock className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Deadline</p>
                        <p className="text-lg font-black">{new Date(order.completionDeadline).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="ml-auto">
                      {order.status === 'pending' && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-destructive font-bold hover:bg-destructive/5"
                          onClick={() => handleCancel(order.id)}
                        >
                          <Ban className="w-4 h-4 mr-2" /> Cancel Request
                        </Button>
                      )}
                      {order.status === 'approved' && (
                        <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl text-sm font-bold border border-primary/20">
                          Active Job
                        </div>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}

          {myOrders.length === 0 && (
            <div className="py-32 text-center bg-white rounded-3xl border-2 border-dashed">
              <div className="bg-secondary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ClipboardList className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No Orders Found</h3>
              <p className="text-muted-foreground font-medium">Head to the marketplace to browse and fulfill tenders.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
