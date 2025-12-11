
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Soup, Cake, Heart, GlassWater, Truck, Box, Factory } from 'lucide-react';
import Link from 'next/link';

const cookingSkills = [
    { name: 'Baking & cake making', icon: <Cake className="w-6 h-6 text-pink-500" /> },
    { name: 'Chocolates making', icon: <Heart className="w-6 h-6 text-red-500" /> },
    { name: 'Pickles / papad making', icon: <GlassWater className="w-6 h-6 text-blue-500" /> },
    { name: 'Catering services', icon: <Truck className="w-6 h-6 text-green-500" /> },
    { name: 'Tiffin or lunch box service', icon: <Box className="w-6 h-6 text-indigo-500" /> },
    { name: 'Food processing (jams, snacks, instant mixes)', icon: <Factory className="w-6 h-6 text-yellow-500" /> },
];

export default function CookingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
             <Link href="/app/finance" className="text-sm text-primary hover:underline mb-2 inline-block">
                &larr; Back to Financial Learning
            </Link>
            <div className="flex items-center gap-4">
                <Soup className="w-10 h-10 text-orange-500" />
                <div>
                <h1 className="text-3xl font-bold">Cooking & Baking</h1>
                <p className="text-muted-foreground">Turn your passion for food into a profession.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cookingSkills.map((skill) => (
              <Card key={skill.name} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center gap-4">
                  {skill.icon}
                  <CardTitle className="text-lg">{skill.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
