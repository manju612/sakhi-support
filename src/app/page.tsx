
import Link from 'next/link';
import { Shield, Bot, GraduationCap, HeartPulse, Users, HandHeart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Logo } from '@/components/logo';

const features = [
  {
    title: "Women Safety",
    description: "SOS alerts, travel monitoring, and trusted contacts to keep you safe.",
    icon: <Shield className="w-8 h-8 text-red-500" />,
  },
  {
    title: "AI Mental Health Support",
    description: "An empathetic AI companion for your emotional well-being.",
    icon: <Bot className="w-8 h-8 text-blue-500" />,
  },
  {
    title: "Financial Learning",
    description: "Empower yourself with professional and vocational skills.",
    icon: <GraduationCap className="w-8 h-8 text-green-500" />,
  },
  {
    title: "Health Assistant",
    description: "Track your cycle, pregnancy, and daily wellness goals.",
    icon: <HeartPulse className="w-8 h-8 text-pink-500" />,
  },
  {
    title: "Community Hub",
    description: "Connect, share, and learn with a supportive community.",
    icon: <Users className="w-8 h-8 text-purple-500" />,
  },
];


export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50/50 text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-4 md:flex">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Features
            </Link>
             <Link href="#about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              About
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container text-center">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                Your Trusted Companion for a Safer, Healthier Life.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                SakhiSupport is an all-in-one platform providing women with tools for safety, mental wellness, skill development, and community support.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                   <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything You Need to Thrive</h2>
              <p className="mt-4 text-muted-foreground">
                From personal safety to professional growth, SakhiSupport is here for you every step of the way.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                     <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section id="about" className="py-20 bg-background">
            <div className="container text-center">
                 <div className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Join a Community of Empowerment?</h2>
                    <p className="mt-4 text-muted-foreground">
                        Create your free account today and start your journey towards a safer, healthier, and more empowered life with SakhiSupport.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" asChild>
                            <Link href="/signup">
                                Sign Up Now <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
            <div className="flex items-center gap-2">
                <HandHeart className="h-6 w-6 text-primary" />
                <span className="font-bold">SakhiSupport</span>
            </div>
            <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} SakhiSupport. All rights reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}
