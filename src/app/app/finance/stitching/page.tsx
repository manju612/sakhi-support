
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Scissors, PenTool, Store, DraftingCompass, Tag, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

const stitchingSkills = [
    { name: 'Tailoring / Stitching', icon: <Scissors className="w-6 h-6 text-pink-500" /> },
    { name: 'Embroidery', icon: <PenTool className="w-6 h-6 text-purple-500" /> },
    { name: 'Boutique management', icon: <Store className="w-6 h-6 text-indigo-500" /> },
    { name: 'Fashion design basics', icon: <DraftingCompass className="w-6 h-6 text-red-500" /> },
    { name: 'Saree rolling & fall/pico work', icon: <Tag className="w-6 h-6 text-green-500" /> },
    { name: 'Handbag / purse making', icon: <ShoppingBag className="w-6 h-6 text-blue-500" /> },
];

export default function StitchingPage() {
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
                <Scissors className="w-10 h-10 text-pink-500" />
                <div>
                <h1 className="text-3xl font-bold">Stitching & Embroidery</h1>
                <p className="text-muted-foreground">Master the art of creating and designing with fabric.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stitchingSkills.map((skill) => (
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
