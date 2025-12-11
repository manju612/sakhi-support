
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, Scissors, Brush, Hand, Sparkles, Droplets } from 'lucide-react';
import Link from 'next/link';

const beauticianSkills = [
    { name: 'Basic beautician course', icon: <Palette className="w-6 h-6 text-pink-500" /> },
    { name: 'Hair styling', icon: <Scissors className="w-6 h-6 text-purple-500" /> },
    { name: 'Makeup artist', icon: <Brush className="w-6 h-6 text-red-500" /> },
    { name: 'Mehndi/Henna designing', icon: <Hand className="w-6 h-6 text-green-500" /> },
    { name: 'Nail art', icon: <Sparkles className="w-6 h-6 text-blue-500" /> },
    { name: 'Spa & wellness services', icon: <Droplets className="w-6 h-6 text-indigo-500" /> },
];

export default function BeauticianPage() {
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
                <Palette className="w-10 h-10 text-red-400" />
                <div>
                <h1 className="text-3xl font-bold">Beautician Course</h1>
                <p className="text-muted-foreground">Unlock your potential in the beauty industry.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beauticianSkills.map((skill) => (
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
