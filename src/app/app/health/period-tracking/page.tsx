
"use client";

import { useState } from 'react';
import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Droplets, Lightbulb, Shield, Leaf, ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { addDays, format, isValid } from 'date-fns';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function PeriodTrackingPage() {
  const [lastPeriodDate, setLastPeriodDate] = useState<Date | undefined>();
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [nextPeriodDate, setNextPeriodDate] = useState<Date | null>(null);
  const { toast } = useToast();

  const handleCalculate = () => {
    if (lastPeriodDate && cycleLength > 0) {
      const nextDate = addDays(lastPeriodDate, cycleLength);
      setNextPeriodDate(nextDate);
      toast({
        title: "Next Period Calculated",
        description: `Your next period is predicted to start around ${format(nextDate, "PPP")}.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Input",
        description: "Please select a valid date and enter a cycle length.",
      });
    }
  };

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
                  <CalendarIcon className="text-pink-600" /> Cycle Tracker
                </CardTitle>
                <CardDescription>Log your cycle to predict your next period.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="last-period-date">Last Period Start Date</Label>
                     <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !lastPeriodDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {lastPeriodDate ? format(lastPeriodDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={lastPeriodDate}
                          onSelect={setLastPeriodDate}
                          initialFocus
                          disabled={(date) => date > new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cycle-length">Average Cycle Length (days)</Label>
                    <Input
                      id="cycle-length"
                      type="number"
                      value={cycleLength}
                      onChange={(e) => setCycleLength(parseInt(e.target.value, 10))}
                      placeholder="e.g., 28"
                    />
                  </div>
                  <Button onClick={handleCalculate}>Calculate Next Period</Button>
                </div>
                {nextPeriodDate && (
                  <div className="mt-6 p-4 bg-pink-100/50 border border-pink-200 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">Your next period is predicted to start on:</p>
                    <p className="text-xl font-bold text-pink-700">{format(nextPeriodDate, "MMMM do, yyyy")}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      This is an estimate. Cycle lengths can vary. Consistent tracking improves accuracy.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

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
