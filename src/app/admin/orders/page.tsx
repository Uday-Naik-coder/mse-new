"use client"

import { Navbar } from '@/components/layout/Navbar';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, XCircle, Clock, Package, MoreHorizontal, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminOrders() {
  const { orders, updateOrderStatus, currentUser } = usePlatformStore();
  const { toast } = useToast();

  if (!currentUser || currentUser.role !== 'admin') {
    return <div className="p-20 text-center">Unauthorized.</div>;
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending': return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">Pending Approval</Badge>;
      case 'approved': return <Badge className="bg-blue-100 text-blue-700 border-none">In Progress</Badge>;
      case 'rejected': return <Badge variant="destructive">Rejected</Badge>;
      case 'completed': return <Badge className="bg-green-100 text-green-700 border-none">Completed</Badge>;
      default: return null;
    }
  };

  const handleAction = (orderId: string, status: 'approved' | 'rejected' | 'completed') => {
    updateOrderStatus(orderId, status);
    toast({
      title: `Order ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      description: `Order ID ${orderId} has been updated.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-headline font-black tracking-tight mb-2">Order Tracking</h1>
            <p className="text-muted-foreground font-medium">Monitor and process MSE fulfillment requests.</p>
          </div>
          <Button variant="outline" size="sm" className="font-bold">
            <Download className="w-4 h-4 mr-2" /> Export Orders
          </Button>
        </div>

        <Card className="border-none shadow-2xl overflow-hidden rounded-3xl">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="py-5 font-black uppercase text-xs">MSE Partner</TableHead>
                  <TableHead className="py-5 font-black uppercase text-xs">Item Details</TableHead>
                  <TableHead className="py-5 font-black uppercase text-xs">Qty</TableHead>
                  <TableHead className="py-5 font-black uppercase text-xs">Value</TableHead>
                  <TableHead className="py-5 font-black uppercase text-xs">Deadline</TableHead>
                  <TableHead className="py-5 font-black uppercase text-xs">Status</TableHead>
                  <TableHead className="py-5 text-right font-black uppercase text-xs">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map(order => (
                  <TableRow key={order.id} className="group hover:bg-muted/30 transition-colors">
                    <TableCell className="py-6">
                      <div className="font-bold">{order.mseName}</div>
                      <div className="text-[10px] text-muted-foreground">ID: {order.mseId}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-primary">{order.itemName}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[200px]">
                        {order.qualitySpecsSnapshot}
                      </div>
                    </TableCell>
                    <TableCell className="font-black">{order.quantity}</TableCell>
                    <TableCell className="font-black text-primary">₹{(order.quantity * order.priceAtOrder).toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(order.completionDeadline).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {order.status === 'pending' && (
                          <>
                            <Button size="icon" variant="ghost" className="text-green-600 hover:bg-green-50" onClick={() => handleAction(order.id, 'approved')}>
                              <CheckCircle2 className="w-5 h-5" />
                            </Button>
                            <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/5" onClick={() => handleAction(order.id, 'rejected')}>
                              <XCircle className="w-5 h-5" />
                            </Button>
                          </>
                        )}
                        {order.status === 'approved' && (
                          <Button variant="outline" size="sm" className="font-bold" onClick={() => handleAction(order.id, 'completed')}>
                            Complete
                          </Button>
                        )}
                        {order.status === 'completed' && (
                          <div className="text-green-600 px-3 py-1 flex items-center gap-1 font-bold text-xs">
                            <CheckCircle2 className="w-4 h-4" /> Finished
                          </div>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {orders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="py-20 text-center text-muted-foreground">
                      No orders placed yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
