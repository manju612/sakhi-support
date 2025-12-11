
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Code, Palette, BookOpen, Laptop, Users, Star, DollarSign, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const courseCategories = [
    { name: 'Tech skills', icon: <Code className="w-6 h-6 text-blue-500" /> },
    { name: 'Non-tech skills', icon: <Users className="w-6 h-6 text-green-500" /> },
    { name: 'Creative careers', icon: <Palette className="w-6 h-6 text-purple-500" /> },
    { name: 'Teaching skills', icon: <BookOpen className="w-6 h-6 text-red-500" /> },
    { name: 'Freelancing skills', icon: <Laptop className="w-6 h-6 text-indigo-500" /> },
    { name: 'Business & admin', icon: <Briefcase className="w-6 h-6 text-pink-500" /> },
    { name: 'Beginner-friendly skills', icon: <Star className="w-6 h-6 text-yellow-500" /> },
    { name: 'High-income skills', icon: <DollarSign className="w-6 h-6 text-orange-500" /> },
];

export default function ProfessionalCoursesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
             <Link href="/app/finance" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Financial Learning
            </Link>
            <div className="flex items-center gap-4">
                <Briefcase className="w-10 h-10 text-green-700" />
                <div>
                    <h1 className="text-3xl font-bold">Explore Professional Courses</h1>
                    <p className="text-muted-foreground">Find the right skills to advance your career.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courseCategories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                <CardHeader className="flex flex-col items-center justify-center text-center p-4">
                  {category.icon}
                  <CardTitle className="text-base mt-2">{category.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
