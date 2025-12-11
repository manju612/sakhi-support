
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Lightbulb, Shield, Leaf, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BeautyTipsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-purple-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/health" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Health Assistant
            </Link>
            <div className="flex items-center gap-4">
              <Sparkles className="w-10 h-10 text-purple-500" />
              <div>
                <h1 className="text-3xl font-bold">Beauty Tips</h1>
                <p className="text-muted-foreground">Embrace your natural glow.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" /> Skincare Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Cleanse your face twice daily to remove dirt and oil.</li>
                  <li>Moisturize your skin to keep it hydrated and soft.</li>
                  <li>Always use sunscreen with SPF 30 or higher to protect from sun damage.</li>
                  <li>Exfoliate once or twice a week to remove dead skin cells.</li>
                  <li>Get enough sleep to allow your skin to repair itself.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="text-red-500" /> Common Precautions
                </CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Always do a patch test before trying new skincare products.</li>
                  <li>Avoid touching your face frequently to prevent spreading bacteria.</li>
                  <li>Don't over-exfoliate, as it can damage your skin barrier.</li>
                  <li>Be gentle when applying products around the eye area.</li>
                  <li>Never sleep with makeup on.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="text-green-500" /> Natural Beauty Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Use honey as a natural moisturizer and for its antibacterial properties.</li>
                  <li>Apply aloe vera gel to soothe irritated or sunburnt skin.</li>
                  <li>Create a simple face mask with yogurt and turmeric for a bright complexion.</li>
                  <li>Stay hydrated and eat a diet rich in antioxidants from fruits and vegetables.</li>
                  <li>Use coconut oil to remove makeup and condition your hair.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
