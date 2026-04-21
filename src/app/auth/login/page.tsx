"use client"

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePlatformStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Briefcase, Lock, Mail, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { users, login } = usePlatformStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = users.find(u => u.email === email && (u.password === password || (!u.password && password === 'password')));
    
    if (user) {
      login(user);
      toast({
        title: "Welcome back!",
        description: `Logged in as ${user.role}`,
      });
      router.push(user.role === 'admin' ? '/admin/dashboard' : '/mse/marketplace');
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: "Invalid credentials. Try admin@quantumlink.com or mse@startup.in",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-primary/10">
          <CardHeader className="text-center space-y-1">
            <div className="mx-auto bg-primary w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
              <Briefcase className="text-primary-foreground w-6 h-6" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">Welcome Back</CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              Access your MSE Aggregator dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    placeholder="admin@quantumlink.com" 
                    className="pl-10 h-11"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 h-11"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-11 font-bold group">
                Login <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account? <a href="/auth/register" className="text-primary font-bold hover:underline">Register as MSE</a>
            </p>
            <div className="bg-muted/50 p-4 rounded-xl text-xs text-left space-y-2 border">
              <p className="font-bold text-muted-foreground">Demo Credentials:</p>
              <p>Admin: <code className="bg-background px-1 rounded">admin@quantumlink.com</code></p>
              <p>MSE: <code className="bg-background px-1 rounded">mse@startup.in</code> (Pass: password)</p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}