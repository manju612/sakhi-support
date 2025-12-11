
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Laptop, FileText, Bot, Mail, Calendar, Headset, Type, Languages, PenLine, UserCircle } from 'lucide-react';
import Link from 'next/link';

const freelancingSkills = [
    { name: 'Content Writing', icon: <FileText className="w-6 h-6 text-blue-500" /> },
    { name: 'Copywriting', icon: <PenLine className="w-6 h-6 text-green-500" /> },
    { name: 'Virtual Assistant Skills', icon: <Bot className="w-6 h-6 text-purple-500" /> },
    { name: 'Email Handling', icon: <Mail className="w-6 h-6 text-red-500" /> },
    { name: 'Scheduling & Calendar Management', icon: <Calendar className="w-6 h-6 text-indigo-500" /> },
    { name: 'Customer Support (Chat/Email/Call)', icon: <Headset className="w-6 h-6 text-pink-500" /> },
    { name: 'Transcription', icon: <Type className="w-6 h-6 text-yellow-500" /> },
    { name: 'Translation (if bilingual)', icon: <Languages className="w-6 h-6 text-orange-500" /> },
    { name: 'Proofreading & Editing', icon: <PenLine className="w-6 h-6 text-teal-500" /> },
    { name: 'Resume / LinkedIn Profile Writing', icon: <UserCircle className="w-6 h-6 text-cyan-500" /> },
];

export default function FreelancingPage() {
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
                <Laptop className="w-10 h-10 text-indigo-500" />
                <div>
                <h1 className="text-3xl font-bold">Freelancing & Online Service Skills</h1>
                <p className="text-muted-foreground">Offer your skills online and build a flexible career.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freelancingSkills.map((skill) => (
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
