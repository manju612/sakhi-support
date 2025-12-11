
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Scissors, PenTool, Component, Hammer, Recycle, Leaf, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const vocationalCourses = [
    { name: 'Car driving (delivery/cab)', icon: <Car className="w-6 h-6 text-blue-500" /> },
    { name: 'Stitching school uniforms', icon: <Scissors className="w-6 h-6 text-green-500" /> },
    { name: 'Soap carving', icon: <PenTool className="w-6 h-6 text-purple-500" /> },
    { name: 'Pottery basics', icon: <Component className="w-6 h-6 text-red-500" /> },
    { name: 'Basic carpentry (DIY)', icon: <Hammer className="w-6 h-6 text-indigo-500" /> },
    { name: 'Iron scrap recycling', icon: <Recycle className="w-6 h-6 text-pink-500" /> },
    { name: 'Herbal product making', icon: <Leaf className="w-6 h-6 text-yellow-500" /> },
];

export default function VocationalCoursesPage() {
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
                <Scissors className="w-10 h-10 text-blue-700" />
                <div>
                    <h1 className="text-3xl font-bold">Explore Vocational Courses</h1>
                    <p className="text-muted-foreground">Discover practical skills for new opportunities.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vocationalCourses.map((course) => (
              <Card key={course.name} className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                <CardHeader className="flex flex-col items-center justify-center text-center p-4">
                  {course.icon}
                  <CardTitle className="text-base mt-2">{course.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
