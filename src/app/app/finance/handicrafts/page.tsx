
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Paintbrush, Gem, Sprout, Puzzle, Gift, SprayCan } from 'lucide-react';
import Link from 'next/link';

const handicraftSkills = [
    { name: 'Jewellery making', icon: <Gem className="w-6 h-6 text-pink-500" /> },
    { name: 'Pottery & clay modeling', icon: <Paintbrush className="w-6 h-6 text-purple-500" /> },
    { name: 'Candle making', icon: <SprayCan className="w-6 h-6 text-indigo-500" /> },
    { name: 'Paper crafts & gift wrapping', icon: <Gift className="w-6 h-6 text-red-500" /> },
    { name: 'Toy making', icon: <Puzzle className="w-6 h-6 text-green-500" /> },
    { name: 'Herbal product making', icon: <Sprout className="w-6 h-6 text-blue-500" /> },
];

export default function HandicraftsPage() {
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
                <Paintbrush className="w-10 h-10 text-yellow-500" />
                <div>
                <h1 className="text-3xl font-bold">Handicrafts</h1>
                <p className="text-muted-foreground">Create beautiful products with your hands.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {handicraftSkills.map((skill) => (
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

