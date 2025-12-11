
"use client";

import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GlassWater, Plus, Minus, Droplet, Lightbulb, ArrowLeft, Bell } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const WATER_GOAL = 8; // 8 glasses a day

export default function WaterTrackerPage() {
  const [waterCount, setWaterCount] = useState(0);
  const [reminders, setReminders] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (reminders) {
      toast({
        title: "Reminders Enabled",
        description: "You'll receive a notification every hour to drink water.",
      });
      interval = setInterval(() => {
        toast({
          title: "💧 Time to Hydrate!",
          description: "Don't forget to drink a glass of water to stay refreshed.",
        });
      }, 3600000); // 1 hour in milliseconds
    } else {
       toast({
        title: "Reminders Disabled",
        description: "You will no longer receive hourly reminders.",
      });
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [reminders, toast]);


  const addGlass = () => {
    if (waterCount < 20) { // Set a reasonable max
        setWaterCount(waterCount + 1);
    }
  };

  const removeGlass = () => {
    if (waterCount > 0) {
      setWaterCount(waterCount - 1);
    }
  };
  
  const progress = (waterCount / WATER_GOAL) * 100;

  return (
    <div className="flex min-h-screen w-full flex-col bg-cyan-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/health" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Health Assistant
            </Link>
            <div className="flex items-center gap-4">
              <GlassWater className="w-10 h-10 text-cyan-500" />
              <div>
                <h1 className="text-3xl font-bold">Water Intake Tracker</h1>
                <p className="text-muted-foreground">Track your daily hydration and get reminders.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplet className="text-cyan-600" /> Today's Goal
                </CardTitle>
                <CardDescription>Aim for at least {WATER_GOAL} glasses of water a day.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <p className="text-6xl font-bold text-cyan-700">{waterCount}</p>
                  <p className="text-muted-foreground">/ {WATER_GOAL} glasses</p>
                </div>
                
                <div className="flex items-center gap-4 justify-center mb-6">
                    <Button size="icon" variant="outline" onClick={removeGlass} disabled={waterCount === 0}>
                        <Minus className="h-5 w-5"/>
                    </Button>
                    <div className="flex items-center gap-2">
                      {Array.from({ length: WATER_GOAL }).map((_, index) => (
                        <Droplet 
                          key={index} 
                          className={`h-8 w-8 transition-colors ${index < waterCount ? 'text-cyan-500 fill-cyan-500' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                     <Button size="icon" variant="outline" onClick={addGlass}>
                        <Plus className="h-5 w-5"/>
                    </Button>
                </div>
                
                <Progress value={progress} className="h-2 [&>div]:bg-cyan-500" />
                {waterCount >= WATER_GOAL && (
                    <p className="text-center text-sm font-medium text-green-600 mt-4">
                        Great job! You've reached your hydration goal for today.
                    </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <Bell className="text-orange-500"/> Hourly Reminders
                  </CardTitle>
                  <CardDescription>Get notified every hour to drink water.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center space-x-2">
                      <Switch id="reminders-switch" checked={reminders} onCheckedChange={setReminders} />
                      <Label htmlFor="reminders-switch">Enable hourly reminders</Label>
                  </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" /> Why Hydration Matters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Water helps regulate body temperature and lubricate your joints.</li>
                  <li>Staying hydrated improves sleep quality, mood, and brain function.</li>
                  <li>Proper hydration can help prevent infections and keep organs functioning properly.</li>
                  <li>Drinking enough water can improve skin health and give you a radiant glow.</li>
                  <li>It's essential for delivering nutrients to cells and removing waste.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
