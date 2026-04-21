"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { adminQualitySpecificationAssistant } from '@/ai/flows/admin-quality-specification-assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';

export function AiSpecAssistant({ onGenerated }: { onGenerated: (specs: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [itemName, setItemName] = useState('');
  const [highLevelSpecs, setHighLevelSpecs] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!itemName || !highLevelSpecs) return;
    setLoading(true);
    try {
      const result = await adminQualitySpecificationAssistant({
        itemName,
        highLevelSpecs,
      });
      onGenerated(result.detailedSpecifications);
      toast({ title: "Specifications Generated", description: "AI has drafted your quality specs." });
    } catch (err) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to generate specs." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-accent/20 bg-accent/5">
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="font-bold text-sm uppercase tracking-wider text-accent">AI Spec Assistant</h3>
        </div>
        
        <div className="grid gap-3">
          <div>
            <Label className="text-xs">Item Name for Context</Label>
            <Input 
              value={itemName} 
              onChange={e => setItemName(e.target.value)} 
              placeholder="e.g. Hospital Beds" 
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Brief Requirements</Label>
            <Textarea 
              value={highLevelSpecs} 
              onChange={e => setHighLevelSpecs(e.target.value)} 
              placeholder="Keywords: grade-A steel, 3-section, durable..." 
              className="text-sm min-h-[60px]"
            />
          </div>
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={loading || !itemName} 
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
          Generate Detailed Specs
        </Button>
      </CardContent>
    </Card>
  );
}
