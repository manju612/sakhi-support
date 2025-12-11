
"use client";

import { AppHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Briefcase, Scissors, Soup, Palette, ArrowRight, TrendingUp, Store, BookOpen, Laptop, Hand } from 'lucide-react';
import Link from 'next/link';

const professionalSkills = [
  { name: 'Business Skills', icon: <Briefcase className="w-5 h-5 text-blue-500" />, href: "/app/finance/business" },
  { name: 'Self Development', icon: <TrendingUp className="w-5 h-5 text-purple-500" />, href: "/app/finance/self-development" },
  { name: 'Marketing & Online Business', icon: <Store className="w-5 h-5 text-green-500" />, href: "/app/finance/marketing" },
  { name: 'Teaching & Learning', icon: <BookOpen className="w-5 h-5 text-red-500" />, href: "/app/finance/teaching" },
  { name: 'Freelancing & Online Service Skills', icon: <Laptop className="w-5 h-5 text-indigo-500" />, href: "/app/finance/freelancing" },
];

const vocationalSkills = [
  { name: 'Stitching & Embroidery', icon: <Scissors className="w-5 h-5 text-pink-500" />, href: "/app/finance/stitching" },
  { name: 'Cooking & Baking', icon: <Soup className="w-5 h-5 text-orange-500" />, href: "/app/finance/cooking" },
  { name: 'Beautician Course', icon: <Palette className="w-5 h-5 text-red-400" />, href: "/app/finance/beautician" },
  { name: 'Handicrafts', icon: <Hand className="w-5 h-5 text-yellow-500" />, href: "/app/finance/handicrafts" },
];


export default function FinancialLearningPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <GraduationCap className="w-10 h-10 text-green-500" />
            <div>
              <h1 className="text-3xl font-bold">Financial Learning</h1>
              <p className="text-muted-foreground">Empower yourself with new skills and knowledge.</p>
            </div>
          </div>

          <Card className="mb-8 overflow-hidden">
            <div className="bg-green-50 p-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Briefcase className="h-7 w-7 text-green-700" />
                  Professional Skill Development
                </CardTitle>
                <CardDescription className="text-base">
                  For women with a formal education, enhance your career profile with in-demand professional skills.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {professionalSkills.map((skill) => (
                    <Link href={skill.href} key={skill.name}>
                      <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-sm h-full justify-center cursor-pointer hover:shadow-md transition-shadow">
                        {skill.icon}
                        <p className="mt-2 text-sm font-medium">{skill.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                 <Button asChild>
                  <Link href="/app/finance/professional-courses">Explore Professional Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </div>
          </Card>
          
          <Card className="overflow-hidden">
            <div className="bg-blue-50 p-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Scissors className="h-7 w-7 text-blue-700" />
                  Vocational & Home-Based Skills
                </CardTitle>
                <CardDescription className="text-base">
                  For women seeking to learn practical skills that can be used from home to generate income.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {vocationalSkills.map((skill) => (
                     <Link href={skill.href || '#'} key={skill.name}>
                      <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-sm h-full justify-center cursor-pointer hover:shadow-md transition-shadow">
                        {skill.icon}
                        <p className="mt-2 text-sm font-medium">{skill.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Button asChild variant="secondary" className="bg-blue-600 text-white hover:bg-blue-700">
                  <Link href="/app/finance/vocational-courses">Explore Vocational Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </div>
          </Card>

        </div>
      </main>
    </div>
  );
}
