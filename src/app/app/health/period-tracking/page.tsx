
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Lightbulb, Shield, Leaf, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PeriodTrackingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-pink-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/health" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Health Assistant
            </Link>
            <div className="flex items-center gap-4">
              <Droplets className="w-10 h-10 text-pink-500" />
              <div>
                <h1 className="text-3xl font-bold">Period Tracking</h1>
                <p className="text-muted-foreground">Insights for a healthy cycle.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" /> Tips for a Healthy Cycle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Track your cycle to understand your body's rhythm. Note start and end dates, flow, and symptoms.</li>
                  <li>Stay hydrated by drinking plenty of water throughout the day.</li>
                  <li>Eat a balanced diet rich in iron, magnesium, and fiber.</li>
                  <li>Incorporate gentle exercise like walking, yoga, or swimming.</li>
                  <li>Ensure you get enough sleep to help your body rest and recover.</li>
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
                  <li>Change sanitary products regularly (every 4-6 hours) to prevent infections.</li>
                  <li>Avoid using scented products that can irritate the vaginal area.</li>
                  <li>Pay attention to any unusual changes in your cycle, such as very heavy bleeding or severe pain.</li>
                  <li>Avoid excessive caffeine and salty foods, which can worsen bloating and cramps.</li>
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
                  <li>Consider using a heat pack or taking a warm bath to ease menstrual cramps.</li>
                  <li>Herbal teas like ginger, chamomile, or peppermint can help soothe discomfort.</li>
                  <li>Practice relaxation techniques like deep breathing or meditation to manage mood swings.</li>
                  <li>Consult a doctor if you experience persistent irregularities or severe symptoms.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
