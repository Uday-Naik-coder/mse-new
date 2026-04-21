
"use client"

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { usePlatformStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, Package, Clock, IndianRupee, Eye, EyeOff, Search, Info, TrendingUp } from 'lucide-react';
import { AiSpecAssistant } from '@/components/dashboard/AiSpecAssistant';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';

export default function AdminDashboard() {
  const { items, orders, addItem, updateItem, deleteItem, currentUser } = usePlatformStore();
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

  const handleAddItem = () => {
    addItem({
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
  };

  const filteredItems = items.filter(it => it.itemName.toLowerCase().includes(searchTerm.toLowerCase()));

  const getItemHoldStats = (itemId: string) => {
    const itemOrders = orders.filter(o => o.itemId === itemId && o.status !== 'rejected');
    const totalCommitted = itemOrders.reduce((sum, o) => sum + o.quantity, 0);
    return totalCommitted;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-headline font-black tracking-tight mb-2">Tender Management</h1>
            <p className="text-muted-foreground font-medium text-lg italic">Distribute high-volume GeM orders to MSE partners.</p>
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
                      <Input type="number" value={newItem.totalQuantity} onChange={e => setNewItem({...newItem, totalQuantity: parseInt(e.target.value)})} />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Price per Unit (₹)</Label>
                      <Input type="number" value={newItem.pricePerUnit} onChange={e => setNewItem({...newItem, pricePerUnit: parseInt(e.target.value)})} />
                    </div>
                    <div className="space-y-2">
                      <Label>Completion Timeline (Days)</Label>
                      <Input type="number" value={newItem.completionTimeDays} onChange={e => setNewItem({...newItem, completionTimeDays: parseInt(e.target.value)})} />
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => {
            const committed = getItemHoldStats(item.id);
            const committedPercent = (committed / item.totalQuantity) * 100;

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
                       <span className="text-xs font-bold text-primary">{committed} / {item.totalQuantity} Units</span>
                    </div>
                    <Progress value={committedPercent} className="h-2 bg-secondary" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-secondary/30 p-3 rounded-xl border border-border/50">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">In Stock</p>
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
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                    <Clock className="w-4 h-4 text-accent" /> Delivery in {item.completionTimeDays} days
                  </div>
                </CardContent>
                <CardFooter className="pt-0 pb-6">
                  <Button 
                    variant={item.isActive ? "outline" : "default"} 
                    className="w-full text-xs font-bold h-10"
                    onClick={() => updateItem(item.id, { isActive: !item.isActive })}
                  >
                    {item.isActive ? <><EyeOff className="w-3 h-3 mr-2" /> Unpublish</> : <><Eye className="w-3 h-3 mr-2" /> Publish Now</>}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed rounded-3xl border-border bg-card/50">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">No bid items found for your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
