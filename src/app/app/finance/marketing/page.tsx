
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Store, Share2, Mail, Megaphone, SquareKanban, MousePointerClick, Award } from 'lucide-react';
import Link from 'next/link';

const marketingSkills = [
    { name: 'Affiliate Marketing', icon: <Share2 className="w-6 h-6 text-blue-500" /> },
    { name: 'Email Marketing', icon: <Mail className="w-6 h-6 text-green-500" /> },
    { name: 'Influencer Marketing', icon: <Megaphone className="w-6 h-6 text-purple-500" /> },
    { name: 'Social Media Page Management', icon: <SquareKanban className="w-6 h-6 text-red-500" /> },
    { name: 'Online Ads (Google Ads, Meta Ads)', icon: <MousePointerClick className="w-6 h-6 text-indigo-500" /> },
    { name: 'Branding', icon: <Award className="w-6 h-6 text-pink-500" /> },
];

export default function MarketingPage() {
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
                <Store className="w-10 h-10 text-green-500" />
                <div>
                <h1 className="text-3xl font-bold">Marketing & Online Business</h1>
                <p className="text-muted-foreground">Grow your business with modern marketing strategies.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketingSkills.map((skill) => (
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
