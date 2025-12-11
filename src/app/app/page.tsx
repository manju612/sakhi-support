"use client";

import Link from 'next/link';
import { Shield, Bot, GraduationCap, HeartPulse, Users, AlertTriangle, BookOpen, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AppHeader } from '@/components/header';
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

const modules = [
  {
    title: "Women Safety",
    description: "SOS, travel companion, and safety alerts.",
    icon: <Shield className="w-8 h-8" />,
    href: "/app/safety",
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    title: "AI Mental Health Support",
    description: "AI chatbot, mood tracking, and mindfulness.",
    icon: <Bot className="w-8 h-8" />,
    href: "/app/mental-health",
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  },
  {
    title: "Financial Learning",
    description: "Online classes and skill development.",
    icon: <GraduationCap className="w-8 h-8" />,
    href: "/app/finance",
    color: "text-green-500",
    bgColor: "bg-green-50"
  },
  {
    title: "Health Assistant",
    description: "Period and pregnancy tracking.",
    icon: <HeartPulse className="w-8 h-8" />,
    href: "/app/health",
    color: "text-pink-500",
    bgColor: "bg-pink-50"
  },
  {
    title: "Community Learning",
    description: "Share skills, tips, and experiences.",
    icon: <Users className="w-8 h-8" />,
    href: "/app/community",
    color: "text-purple-500",
    bgColor: "bg-purple-50"
  }
];

export default function SakhiSupportDashboard() {
  const { toast } = useToast();

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-5xl">

          <Card className="mb-8 bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle>Welcome to SakhiSupport</CardTitle>
              <CardDescription>Your trusted companion for safety, health, and growth.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center gap-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 w-full sm:w-auto">
                    <AlertTriangle className="mr-2 h-5 w-5" /> Quick Emergency
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Activate SOS?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will immediately send an alert with your current location to your trusted contacts.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => toast({ title: "SOS Activated!", description: "Alerts have been sent to your trusted contacts."})}
                    >
                      Confirm SOS
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <p className="text-sm text-muted-foreground">Press in case of an emergency to alert your trusted contacts.</p>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {modules.map((module) => (
              <Link href={module.href} key={module.title} className="block">
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className={`p-3 rounded-full ${module.bgColor} ${module.color}`}>
                      {module.icon}
                    </div>
                    <div className="grid gap-1">
                      <CardTitle>{module.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{module.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary" /> Daily Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Practice deep breathing for 5 minutes today to reduce stress and improve focus.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /> Reminders</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">No active reminders.</p>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
