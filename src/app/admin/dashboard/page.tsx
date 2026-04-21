"use client"

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, Package, Clock, Search, TrendingUp, Users, ClipboardList, Building2, ShieldCheck } from 'lucide-react';
import { AiSpecAssistant } from '@/components/dashboard/AiSpecAssistant';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminDashboard() {
  const { items, orders, users, addItem, updateItem, deleteItem, currentUser } = usePlatformStore();
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const [newItem, setNewItem] = useState({
    itemName: '',
    totalQuantity: 0,
    qualitySpecs: '',
    completionTimeDays: 7,
    pricePerUnit: 0,
    isActive: true,
    visibleToMSEs: [] as string[]
  });

  const [isOpen, setIsOpen] = useState(false);

  if (!currentUser || currentUser.role !== 'admin') {
    return <div className="p-20 text-center">Unauthorized. Please login as Admin.</div>;
  }

  const handleAddItem = async () => {
    try {
      await addItem({
        ...newItem,
        createdBy: currentUser.id
      });
      setIsOpen(false);
      setNewItem({
        itemName: '',
        totalQuantity: 0,
        qualitySpecs: '',
        completionTimeDays: 7,
        pricePerUnit: 0,
        isActive: true,
        visibleToMSEs: []
      });
      toast({ title: "Item Added", description: "Successfully listed a new bid item for MSE aggregation." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

  const filteredItems = items.filter(it => it.itemName.toLowerCase().includes(searchTerm.toLowerCase()));
  const msePartners = users.filter(u => u.role === 'mse');

  const getItemCommitment = (itemId: string) => {
    const itemOrders = orders.filter(o => o.itemId === itemId && o.status !== 'rejected');
    const totalCommitted = itemOrders.reduce((sum, o) => sum + o.quantity, 0);
    const activePartners = new Set(itemOrders.map(o => o.mseId)).size;
    return { totalCommitted, activePartners };
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-headline font-black tracking-tight mb-2">Admin Control Center</h1>
            <p className="text-muted-foreground font-medium text-lg italic">Oversee tenders and manage your MSE network.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search tender items..." 
                className="pl-10 h-11" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="font-bold h-11 px-6 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90">
                  <Plus className="mr-2 w-5 h-5" /> New Tender Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-headline">Register Won Bid Item</DialogTitle>
                </DialogHeader>
                
                <div className="grid gap-6 py-4">
                  <AiSpecAssistant onGenerated={(specs) => setNewItem({...newItem, qualitySpecs: specs})} />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Item Name</Label>
                      <Input value={newItem.itemName} onChange={e => setNewItem({...newItem, itemName: e.target.value})} placeholder="e.g. Solar LED Street Lights" />
                    </div>
                    <div className="space-y-2">
                      <Label>Total Quantity Won</Label>
                      <Input type="number" value={newItem.totalQuantity} onChange={e => setNewItem({...newItem, totalQuantity: parseInt(e.target.value) || 0})} />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Price per Unit (₹)</Label>
                      <Input type="number" value={newItem.pricePerUnit} onChange={e => setNewItem({...newItem, pricePerUnit: parseInt(e.target.value) || 0})} />
                    </div>
                    <div className="space-y-2">
                      <Label>Completion Timeline (Days)</Label>
                      <Input type="number" value={newItem.completionTimeDays} onChange={e => setNewItem({...newItem, completionTimeDays: parseInt(e.target.value) || 7})} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Quality & Technical Specifications</Label>
                    <Textarea 
                      className="min-h-[120px]" 
                      value={newItem.qualitySpecs} 
                      onChange={e => setNewItem({...newItem, qualitySpecs: e.target.value})} 
                      placeholder="Specify materials, ISO standards, etc..."
                    />
                  </div>

                  <Button onClick={handleAddItem} className="w-full font-bold h-12">Publish to Marketplace</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs defaultValue="tenders" className="space-y-8">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="tenders" className="font-bold">Active Tenders</TabsTrigger>
            <TabsTrigger value="partners" className="font-bold">Partner Directory</TabsTrigger>
          </TabsList>

          <TabsContent value="tenders" className="space-y-12">
            {/* Commitment Summary Section */}
            <section>
              <h2 className="text-xl font-headline font-bold mb-6 flex items-center gap-2 text-accent">
                <ClipboardList className="w-5 h-5" /> Active Commitment Summary
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-card border-none shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-accent" /> Capacity Distribution
                    </CardTitle>
                    <CardDescription>Percentage of inventory claimed by partners.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {items.slice(0, 3).map(item => {
                        const { totalCommitted } = getItemCommitment(item.id);
                        const percent = (totalCommitted / item.totalQuantity) * 100;
                        return (
                          <div key={item.id} className="space-y-1.5">
                            <div className="flex justify-between text-xs font-bold">
                              <span className="truncate max-w-[200px]">{item.itemName}</span>
                              <span className="text-primary">{totalCommitted} / {item.totalQuantity} Units ({percent.toFixed(0)}%)</span>
                            </div>
                            <Progress value={percent} className="h-2 bg-secondary" />
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-none shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" /> Recent Claims
                    </CardTitle>
                    <CardDescription>Waiting for your processing.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30">
                          <TableHead className="text-[10px] font-black uppercase">Partner</TableHead>
                          <TableHead className="text-[10px] font-black uppercase">Item</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-right">Qty</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders.filter(o => o.status === 'pending').slice(0, 3).map(order => (
                          <TableRow key={order.id}>
                            <TableCell className="text-xs font-bold py-3">{order.mseName}</TableCell>
                            <TableCell className="text-xs text-muted-foreground py-3 truncate max-w-[100px]">{order.itemName}</TableCell>
                            <TableCell className="text-xs font-black text-right py-3">{order.quantity}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Main Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map(item => {
                const { totalCommitted, activePartners } = getItemCommitment(item.id);
                const committedPercent = (totalCommitted / item.totalQuantity) * 100;

                return (
                  <Card key={item.id} className="group overflow-hidden border border-border bg-card shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="h-1.5 bg-primary w-full" />
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant={item.isActive ? "default" : "secondary"} className="font-bold">
                          {item.isActive ? 'Active' : 'Draft'}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => deleteItem(item.id)}
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{item.itemName}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-accent" /> Committed Volume
                          </p>
                          <span className="text-xs font-bold text-primary">{totalCommitted} / {item.totalQuantity} Units</span>
                        </div>
                        <Progress value={committedPercent} className="h-2 bg-secondary" />
                        <p className="text-[10px] text-muted-foreground font-medium italic">
                          Claimed by {activePartners} unique partner{activePartners !== 1 ? 's' : ''}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-secondary/30 p-3 rounded-xl border border-border/50">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Available</p>
                          <div className="flex items-center gap-1.5 font-black text-lg">
                            <Package className="w-4 h-4 text-accent" />
                            {item.remainingQuantity}
                          </div>
                        </div>
                        <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
                          <p className="text-[10px] font-bold text-primary uppercase mb-1">Unit Price</p>
                          <div className="flex items-center gap-1.5 font-black text-lg text-primary">
                            ₹{item.pricePerUnit}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0 pb-6">
                      <Button 
                        variant={item.isActive ? "outline" : "default"} 
                        className="w-full text-xs font-bold h-10"
                        onClick={() => updateItem(item.id, { isActive: !item.isActive })}
                      >
                        {item.isActive ? 'Unpublish' : 'Publish Now'}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="partners">
            <Card className="border-none shadow-xl bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-primary" />
                  Registered MSE Partners
                </CardTitle>
                <CardDescription>Verify and manage all micro & small enterprises in your network.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="font-bold">Business Name</TableHead>
                      <TableHead className="font-bold">Email Address</TableHead>
                      <TableHead className="font-bold">GST Number</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {msePartners.map(mse => (
                      <TableRow key={mse.id} className="hover:bg-muted/20">
                        <TableCell className="font-bold">{mse.businessName || 'N/A'}</TableCell>
                        <TableCell className="text-muted-foreground">{mse.email}</TableCell>
                        <TableCell className="font-mono text-xs">{mse.gstNumber || 'N/A'}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-500/10 text-green-500 border-none">
                            <ShieldCheck className="w-3 h-3 mr-1" /> Verified
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="font-bold text-primary">View Profile</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {msePartners.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-20 text-muted-foreground italic">
                          No partners registered yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
