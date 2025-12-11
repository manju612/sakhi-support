
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Baby, Lightbulb, Shield, Leaf, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PregnancyJourneyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-blue-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/health" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Health Assistant
            </Link>
            <div className="flex items-center gap-4">
              <Baby className="w-10 h-10 text-blue-500" />
              <div>
                <h1 className="text-3xl font-bold">Pregnancy Journey</h1>
                <p className="text-muted-foreground">Guidance for a healthy pregnancy.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" /> Tips for a Healthy Pregnancy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Take prenatal vitamins as prescribed by your doctor, especially folic acid.</li>
                  <li>Eat a nutritious diet with plenty of fruits, vegetables, lean proteins, and whole grains.</li>
                  <li>Stay active with gentle exercises like walking and prenatal yoga, as approved by your doctor.</li>
                  <li>Get plenty of rest and aim for 7-9 hours of sleep per night.</li>
                  <li>Stay hydrated by drinking lots of water.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="text-red-500" /> Precautions to Take
                </CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Avoid alcohol, smoking, and illicit drugs.</li>
                  <li>Limit caffeine intake.</li>
                  <li>Avoid raw or undercooked meats, eggs, and certain types of fish high in mercury.</li>
                  <li>Be cautious with certain activities that have a risk of falling.</li>
                  <li>Do not take any medications without consulting your doctor.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="text-green-500" /> Health Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Attend all your prenatal check-ups to monitor your and your baby's health.</li>
                  <li>Join a prenatal class to prepare for childbirth and newborn care.</li>
                  <li>Practice pelvic floor exercises (Kegels) to strengthen muscles for delivery.</li>
                  <li>Manage stress through relaxation techniques, hobbies, and talking to your partner or friends.</li>
                  <li>Educate yourself about the signs of labor and when to call your doctor.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
