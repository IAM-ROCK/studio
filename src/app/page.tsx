
import { Button } from "@/components/ui/button"
import { ShieldCheck, ArrowRight, BarChart3, TrendingDown, Target, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="h-20 flex items-center justify-between px-6 md:px-12 border-b bg-white">
        <Link href="/" className="flex items-center gap-2">
          <div className="p-2 bg-primary rounded-xl">
            <ShieldCheck className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-primary">AdWaste AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Log in</Link>
          </Button>
          <Button asChild className="bg-primary text-white font-semibold rounded-full px-6">
            <Link href="/dashboard">Get Started Free</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center bg-background overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent"></div>
        
        <div className="max-w-4xl space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-sm">
            <Zap className="w-4 h-4 fill-accent" />
            AI-Powered Amazon PPC Optimization
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
            Stop Burning Your <span className="text-primary">Ad Budget</span> on Amazon
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Identify and pause wasted keywords in seconds. AdWaste AI connects to your Seller Central accounts to automatically find bleed and improve your ACOS.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" asChild className="h-14 px-8 text-lg font-bold rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
              <Link href="/dashboard" className="gap-2">Start Detecting Waste <ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full border-slate-200 bg-white">
              Watch Demo Video
            </Button>
          </div>
        </div>

        {/* Mock Dashboard Image */}
        <div className="mt-16 max-w-6xl w-full mx-auto p-4 bg-white rounded-3xl shadow-2xl border border-slate-100 relative group overflow-hidden">
          <Image 
            src="https://picsum.photos/seed/adwaste-landing/1200/800"
            alt="AdWaste AI Dashboard Preview"
            width={1200}
            height={800}
            className="rounded-2xl"
            data-ai-hint="analytics dashboard"
          />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold md:text-4xl text-slate-900">Why Top Amazon Agencies Use AdWaste AI</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-lg">Scale your agency without scaling your spreadsheet manual labor.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Multi-Account Sync",
                desc: "Connect hundreds of Amazon accounts via secure SP-API and see data in one unified dashboard.",
                icon: Target
              },
              {
                title: "Rule-Based Detection",
                desc: "Instantly flag keywords with zero orders, high ACOS, or poor conversion rates automatically.",
                icon: TrendingDown
              },
              {
                title: "AI Recommendations",
                desc: "Get human-readable suggestions on whether to pause, lower bids, or add negative keywords.",
                icon: BrainCircuit
              }
            ].map((feature, i) => (
              <div key={i} className="space-y-4 p-8 rounded-2xl bg-background border border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="font-bold text-xl text-white tracking-tight">AdWaste AI</span>
          </div>
          <div className="flex gap-8 text-sm">
            <Link href="#" className="hover:text-white">Terms of Service</Link>
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">API Documentation</Link>
          </div>
          <div className="text-sm">
            © 2024 AdWaste AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

function BrainCircuit(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.105V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2.143a4 4 0 0 0 .143-1 4 4 0 0 0-8 0" />
      <path d="M15 13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2" />
      <path d="M15 7v2" />
      <path d="M12 7v2" />
    </svg>
  )
}
