
"use client";

import { useState, useMemo } from 'react';
import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Baby, Lightbulb, Shield, Leaf, ArrowLeft, Calendar as CalendarIcon, Forward, Rewind } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { addDays, differenceInWeeks, format, isValid, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { pregnancyWeeks, PregnancyWeek } from '@/lib/pregnancy-weeks';

export default function PregnancyJourneyPage() {
  const [lastPeriodDate, setLastPeriodDate] = useState<Date | undefined>();
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [currentWeek, setCurrentWeek] = useState<number | null>(null);
  const { toast } = useToast();

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    
    const today = startOfDay(new Date());
    if (date > today) {
        toast({
            variant: "destructive",
            title: "Invalid Date",
            description: "Please select a date in the past for your last menstrual period.",
        });
        return;
    }

    setLastPeriodDate(date);
    const calculatedDueDate = addDays(date, 280); // Average 280 days (40 weeks)
    setDueDate(calculatedDueDate);

    const week = differenceInWeeks(today, date);
    if (week >= 0 && week <= 42) {
      setCurrentWeek(week + 1);
    } else {
      setCurrentWeek(null);
    }
    
    toast({
      title: "Date Updated",
      description: `Your estimated due date is ${format(calculatedDueDate, "PPP")}.`,
    });
  };
  
  const weekData: PregnancyWeek | undefined = useMemo(() => {
    if (currentWeek === null) return undefined;
    return pregnancyWeeks.find(w => w.week === currentWeek);
  }, [currentWeek]);

  const goToWeek = (week: number) => {
    if (week >= 1 && week <= 40) {
      setCurrentWeek(week);
    }
  }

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
                  <CalendarIcon className="text-blue-600" /> Pregnancy Tracker
                </CardTitle>
                <CardDescription>Select the first day of your last menstrual period to get started.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 mb-6">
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
                          onSelect={handleDateSelect}
                          initialFocus
                          disabled={(date) => date > new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {dueDate && (
                  <div className="p-4 bg-blue-100/50 border border-blue-200 rounded-lg text-center mb-6">
                    <p className="text-sm text-muted-foreground">Your estimated due date is:</p>
                    <p className="text-xl font-bold text-blue-700">{format(dueDate, "MMMM do, yyyy")}</p>
                  </div>
                )}
                
                {currentWeek !== null && weekData && (
                  <Card className="bg-white">
                    <CardHeader>
                       <CardTitle>Week {weekData.week}: {weekData.title}</CardTitle>
                       <CardDescription>{weekData.babySize}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">What's happening with baby?</h4>
                          <p className="text-muted-foreground text-sm">{weekData.babyDevelopment}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">What's happening with you?</h4>
                          <p className="text-muted-foreground text-sm">{weekData.momSymptoms}</p>
                        </div>
                      </div>
                       <div className="flex justify-between items-center mt-6">
                        <Button variant="outline" onClick={() => goToWeek(currentWeek - 1)} disabled={currentWeek <= 1}>
                          <Rewind className="mr-2" /> Previous Week
                        </Button>
                        <span className="text-sm font-medium">Week {currentWeek}</span>
                        <Button variant="outline" onClick={() => goToWeek(currentWeek + 1)} disabled={currentWeek >= 40}>
                          Next Week <Forward className="ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>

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
