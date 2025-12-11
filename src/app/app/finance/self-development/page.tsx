
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, MessageSquare, Languages, Clock, Puzzle, Users, Briefcase, Star } from 'lucide-react';
import Link from 'next/link';

const selfDevelopmentSkills = [
    { name: 'Communication Skills', icon: <MessageSquare className="w-6 h-6 text-blue-500" /> },
    { name: 'English Speaking', icon: <Languages className="w-6 h-6 text-green-500" /> },
    { name: 'Time Management', icon: <Clock className="w-6 h-6 text-purple-500" /> },
    { name: 'Problem-Solving', icon: <Puzzle className="w-6 h-6 text-red-500" /> },
    { name: 'Leadership Skills', icon: <Users className="w-6 h-6 text-indigo-500" /> },
    { name: 'Professional Etiquette', icon: <Briefcase className="w-6 h-6 text-pink-500" /> },
    { name: 'Confidence Building', icon: <Star className="w-6 h-6 text-yellow-500" /> },
];

export default function SelfDevelopmentPage() {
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
                <TrendingUp className="w-10 h-10 text-purple-500" />
                <div>
                <h1 className="text-3xl font-bold">Self Development</h1>
                <p className="text-muted-foreground">Enhance your personal and professional growth.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selfDevelopmentSkills.map((skill) => (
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
