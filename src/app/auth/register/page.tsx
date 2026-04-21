
"use client"

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePlatformStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Factory, Mail, Building, FileText, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    businessName: '',
    gstNumber: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const { register } = usePlatformStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password.length < 6) {
      toast({
        variant: "destructive",
        title: "Weak Password",
        description: "Password must be at least 6 characters long.",
      });
      return;
    }

    try {
      await register({
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        password: formData.password,
        role: 'mse',
        businessName: formData.businessName,
        gstNumber: formData.gstNumber
      });

      toast({
        title: "Account Created",
        description: "Welcome to MSE Aggregator! You can now browse bids.",
      });
      router.push('/mse/marketplace');
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: err.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg shadow-2xl border-primary/10 overflow-hidden bg-card">
          <div className="bg-primary h-2 w-full" />
          <CardHeader className="text-center space-y-1">
            <div className="mx-auto bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Factory className="text-primary w-6 h-6" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">MSE Partner Registration</CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              Join the official MSE Aggregator network to fulfill GeM tenders.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Legal Business Name</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="businessName" 
                      placeholder="e.g. Acme Mfg Ltd" 
                      className="pl-10 h-11"
                      value={formData.businessName}
                      onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gstNumber">GST Number</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="gstNumber" 
                      placeholder="15-digit GSTIN" 
                      className="pl-10 h-11"
                      value={formData.gstNumber}
                      onChange={(e) => setFormData({...formData, gstNumber: e.target.value})}
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Work Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="contact@yourbusiness.com" 
                    className="pl-10 h-11"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Set Login Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 characters" 
                    className="pl-10 h-11 pr-10"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-foreground hover:text-primary"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 font-bold mt-4 group">
                Create Partner Account <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t bg-muted/30 py-4">
            <p className="text-sm text-muted-foreground">
              Already a registered partner? <a href="/auth/login" className="text-primary font-bold hover:underline">Login here</a>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
