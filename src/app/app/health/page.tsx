
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Droplets, Baby, Sparkles, HeartPulse, GlassWater } from 'lucide-react';
import Link from 'next/link';

const healthCategories = [
  {
    title: "Period Tracking",
    description: "Track your cycle and get personalized insights.",
    icon: <Droplets className="w-8 h-8" />,
    href: "/app/health/period-tracking",
    color: "text-pink-500",
    bgColor: "bg-pink-50"
  },
  {
    title: "Pregnancy Journey",
    description: "Follow your baby's growth week by week.",
    icon: <Baby className="w-8 h-8" />,
    href: "/app/health/pregnancy-journey",
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  },
  {
    title: "Beauty Tips",
    description: "Discover natural beauty and skincare secrets.",
    icon: <Sparkles className="w-8 h-8" />,
    href: "/app/health/beauty-tips",
    color: "text-purple-500",
    bgColor: "bg-purple-50"
  },
   {
    title: "Water Intake Tracker",
    description: "Stay hydrated and track your daily water goals.",
    icon: <GlassWater className="w-8 h-8" />,
    href: "/app/health/water-tracker",
    color: "text-cyan-500",
    bgColor: "bg-cyan-50"
  }
];

export default function HealthAssistantPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app" className="text-sm text-primary hover:underline mb-2 inline-block">
                &larr; Back to Dashboard
            </Link>
            <div className="flex items-center gap-4">
                <HeartPulse className="w-10 h-10 text-pink-500" />
                <div>
                <h1 className="text-3xl font-bold">Health Assistant</h1>
                <p className="text-muted-foreground">Your guide to personal wellness.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {healthCategories.map((category) => (
              <Link href={category.href} key={category.title} className="block">
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className={`p-3 rounded-full ${category.bgColor} ${category.color}`}>
                      {category.icon}
                    </div>
                    <div className="grid gap-1">
                      <CardTitle>{category.title}</CardTitle>
                       <CardDescription>{category.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
