import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { ArrowRight, ShieldCheck, Zap, BarChart3, Briefcase, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold mb-8 animate-pulse-subtle">
              <Zap className="w-4 h-4" /> Empowering Micro & Small Enterprises
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-black text-foreground mb-6 leading-tight tracking-tight">
              MSE <span className="text-primary italic">Aggregator</span> <br />
              <span className="text-foreground">Scale Govt. Procurement</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-medium">
              We bridge the gap for GeM tenders. We secure high-volume government bids and aggregate MSE fulfillment capabilities for maximum efficiency and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/auth/register">
                <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-xl shadow-primary/20 group">
                  Register as Partner <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold">
                  Member Login
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 border-y border-border">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-card shadow-xl border border-border hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Verified Tenders</h3>
                <p className="text-muted-foreground font-medium">All items are pre-qualified and won by Admin on gem.gov.in, ensuring legitimate opportunities.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-card shadow-xl border border-border hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Real-time Claims</h3>
                <p className="text-muted-foreground font-medium">Instant stock tracking. Claim your production capacity immediately through our marketplace.</p>
              </div>

              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-card shadow-xl border border-border hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Transparent Scale</h3>
                <p className="text-muted-foreground font-medium">From micro-batches to bulk orders. We help you scale production with government standards.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary text-primary-foreground text-center">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80 font-medium">MSE Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">₹12Cr+</div>
              <div className="text-primary-foreground/80 font-medium">Tenders Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15k+</div>
              <div className="text-primary-foreground/80 font-medium">Orders Fulfilled</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-primary-foreground/80 font-medium">Quality Compliance</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            <span className="font-headline text-lg font-bold">MSE Aggregator</span>
          </div>
          <div className="text-sm text-muted-foreground font-medium">
            © 2025 MSE Aggregator. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Help Center</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}