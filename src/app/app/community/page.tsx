
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageCircle, HeartPulse, Utensils, Users as UsersIcon, BrainCircuit, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const communityCategories = [
  {
    title: "Funny Chat",
    description: "Share a laugh and brighten your day with jokes and funny stories.",
    icon: <MessageCircle className="w-8 h-8" />,
    href: "/app/community/funny-chat",
    color: "text-amber-500",
    bgColor: "bg-amber-50"
  },
  {
    title: "Health Tips",
    description: "Exchange advice on fitness, nutrition, and well-being.",
    icon: <HeartPulse className="w-8 h-8" />,
    href: "/app/community/health-tips",
    color: "text-pink-500",
    bgColor: "bg-pink-50"
  },
  {
    title: "Food & Recipes",
    description: "Share your favorite recipes and delicious food discoveries.",
    icon: <Utensils className="w-8 h-8" />,
    href: "/app/community/food-recipes",
    color: "text-orange-500",
    bgColor: "bg-orange-50"
  },
   {
    title: "Relations & Bonds",
    description: "Discuss relationships, friendships, and family connections.",
    icon: <UsersIcon className="w-8 h-8" />,
    href: "/app/community/relations-bonds",
    color: "text-purple-500",
    bgColor: "bg-purple-50"
  },
   {
    title: "Control Mental Stress",
    description: "Find support and strategies for managing stress and anxiety.",
    icon: <BrainCircuit className="w-8 h-8" />,
    href: "/app/mental-health",
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  }
];

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </Link>
            <div className="flex items-center gap-4">
                <UsersIcon className="w-10 h-10 text-purple-500" />
                <div>
                <h1 className="text-3xl font-bold">Community Hub</h1>
                <p className="text-muted-foreground">Connect, share, and learn together.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {communityCategories.map((category) => (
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
