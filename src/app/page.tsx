import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Check, Star, Zap, Shield, BarChart3, Globe, ChevronRight } from "lucide-react";

const features = [
  { icon: Zap, title: "Ship in minutes", desc: "Pre-built components and patterns so you can focus on what makes your product unique, not boilerplate." },
  { icon: Shield, title: "Secure by default", desc: "Auth, permissions, and data validation baked in. OWASP best practices out of the box." },
  { icon: BarChart3, title: "Built-in analytics", desc: "Track signups, conversions, and revenue from day one with pre-wired dashboards." },
  { icon: Globe, title: "Global edge network", desc: "Deploy to 200+ cities worldwide with zero config. Sub-100ms response times guaranteed." },
];

const testimonials = [
  { name: "Sarah Chen", role: "CTO at Acme", text: "We cut our time-to-launch by 60% using this template. Absolutely incredible DX.", stars: 5 },
  { name: "Marcus Rivera", role: "Founder at Loopify", text: "The auth flows alone saved us 3 weeks. Everything just works.", stars: 5 },
  { name: "Priya Patel", role: "Lead Eng at Forma", text: "Best Next.js template I've used. The code quality is production-grade.", stars: 5 },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    desc: "Perfect for side projects",
    features: ["Up to 1,000 users", "3 team members", "Community support", "Basic analytics"],
    cta: "Start free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    desc: "For growing startups",
    features: ["Unlimited users", "10 team members", "Priority support", "Advanced analytics", "Custom domain", "SSO/SAML"],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For scale",
    features: ["Unlimited everything", "Unlimited seats", "Dedicated support", "SLA guarantee", "Custom contracts", "HIPAA / SOC 2"],
    cta: "Contact sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-primary" />
            <span className="font-bold text-lg">LaunchKit</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {["Features", "Pricing", "Docs", "Blog"].map((item) => (
              <Link key={item} href="#" className="text-muted-foreground hover:text-foreground transition-colors">{item}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get started <ArrowRight className="h-3.5 w-3.5" /></Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-20 pb-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(from_var(--primary)_h_s_l_/_0.15),transparent)]" />
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-6 gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
              Now with AI-powered onboarding
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Build faster.<br />
              <span className="text-primary">Ship sooner.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The complete Next.js SaaS starter kit. Auth, billing, analytics, and a
              beautiful UI — all wired together and ready to customize.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap mb-10">
              <Button size="lg" className="gap-2 px-8">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                View demo <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">No credit card required · 14-day free trial · Cancel anytime</p>
          </div>
        </section>

        {/* Logos */}
        <section className="border-y py-10">
          <div className="max-w-5xl mx-auto px-4">
            <p className="text-center text-sm text-muted-foreground mb-8">Trusted by 2,000+ startups</p>
            <div className="flex items-center justify-center gap-10 flex-wrap opacity-50 grayscale">
              {["Acme Inc", "Loopify", "Forma", "Zenith", "Crestline"].map((logo) => (
                <span key={logo} className="text-lg font-bold tracking-tight">{logo}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Features</Badge>
              <h2 className="text-4xl font-bold tracking-tight mb-4">Everything you need to launch</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Stop rebuilding the same infrastructure. We've done the hard parts so you can focus on your core product.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f) => (
                <Card key={f.title} className="border shadow-none hover:shadow-sm transition-shadow">
                  <CardContent className="p-6">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <f.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Testimonials</Badge>
              <h2 className="text-4xl font-bold tracking-tight">Loved by builders</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <Card key={t.name} className="border-0 shadow-sm bg-background">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                    <Separator className="my-4" />
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Pricing</Badge>
              <h2 className="text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
              <p className="text-muted-foreground">Start free, scale as you grow. No hidden fees.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative ${plan.popular ? "border-primary shadow-lg shadow-primary/10 scale-105" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="text-xs">Most popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="mb-6">
                      <p className="text-sm font-medium text-muted-foreground mb-1">{plan.name}</p>
                      <p className="text-4xl font-bold">{plan.price}<span className="text-sm font-normal text-muted-foreground">{plan.price !== "Custom" ? "/mo" : ""}</span></p>
                      <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to launch?</h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">Join 2,000+ founders who ship faster with LaunchKit.</p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <div className="flex gap-2 flex-1 max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex h-10 flex-1 rounded-lg border-0 bg-white/20 px-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <Button variant="secondary" size="default">Join waitlist</Button>
              </div>
            </div>
            <p className="text-xs text-primary-foreground/60 mt-4">No spam. Unsubscribe anytime.</p>
          </div>
        </section>
      </main>

      <footer className="border-t py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-primary" />
            <span className="font-semibold text-foreground">LaunchKit</span>
          </div>
          <p>Built with Next.js 15 · Tailwind CSS 4 · shadcn/ui</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Docs"].map((l) => (
              <Link key={l} href="#" className="hover:text-foreground transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
