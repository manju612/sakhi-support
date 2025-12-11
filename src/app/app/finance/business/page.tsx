
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Building, Laptop, BarChart, PenTool, Rocket, Store, Target } from 'lucide-react';
import Link from 'next/link';

const businessSkills = [
    { name: 'MS Office (Word, Excel, PowerPoint)', icon: <Laptop className="w-6 h-6 text-blue-500" /> },
    { name: 'Google Workspace (Docs, Sheets, Drive)', icon: <Building className="w-6 h-6 text-green-500" /> },
    { name: 'Project Management (Trello, Notion, Asana)', icon: <PenTool className="w-6 h-6 text-purple-500" /> },
    { name: 'Bookkeeping (Tally, Excel Accounting)', icon: <BarChart className="w-6 h-6 text-red-500" /> },
    { name: 'Business Communication', icon: <Rocket className="w-6 h-6 text-indigo-500" /> },
    { name: 'Entrepreneurship Skills', icon: <Store className="w-6 h-6 text-pink-500" /> },
    { name: 'Sales & Lead Generation', icon: <Target className="w-6 h-6 text-yellow-500" /> },
    { name: 'Online Store Management (Meesho, Amazon, Shopify)', icon: <Laptop className="w-6 h-6 text-orange-500" /> },
];

export default function BusinessSkillsPage() {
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
                <Briefcase className="w-10 h-10 text-blue-500" />
                <div>
                <h1 className="text-3xl font-bold">Business Skills</h1>
                <p className="text-muted-foreground">Master essential tools and strategies for the modern workplace.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessSkills.map((skill) => (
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
