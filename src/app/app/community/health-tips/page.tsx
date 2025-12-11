
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { HeartPulse, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const chatMessages = [
    { user: 'Sonia', avatar: 'S', text: "What's a good morning routine for more energy? I always feel so sluggish." },
    { user: 'Deepa', avatar: 'D', text: "I started drinking a glass of warm lemon water right after waking up. It really helps! And 15 minutes of simple stretching." },
    { user: 'You', avatar: 'Y', text: "Stretching sounds great. Any specific ones you'd recommend?" },
    { user: 'Ravi', avatar: 'R', text: "I've been trying to eat healthier. Any simple tips for someone who doesn't cook much?" },
    { user: 'Sonia', avatar: 'S', text: "Deepa, I'll try the lemon water! Ravi, maybe start with adding more fruits to your breakfast? Like a banana or some berries with yogurt." },
    { user: 'Deepa', avatar: 'D', text: "For stretching, I just do some sun salutations. You can find easy tutorials online. It wakes up the whole body." },
];

export default function HealthTipsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-pink-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/community" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Community Hub
            </Link>
            <div className="flex items-center gap-4">
              <HeartPulse className="w-10 h-10 text-pink-500" />
              <div>
                <h1 className="text-3xl font-bold">Health Tips</h1>
                <p className="text-muted-foreground">Exchange advice on fitness, nutrition, and well-being.</p>
              </div>
            </div>
          </div>

          <Card className="flex flex-col h-[70vh]">
            <CardHeader>
              <CardTitle>Welcome to the Health Tips Chat!</CardTitle>
              <CardDescription>Share your wellness journey and learn from others.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 w-full pr-4 mb-4">
                <div className="space-y-6">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.user === 'You' ? 'justify-end' : ''}`}>
                      {msg.user !== 'You' && (
                        <Avatar className="h-9 w-9">
                           <AvatarFallback className="bg-gray-200 text-gray-600">{msg.avatar}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={`rounded-lg px-4 py-2 max-w-sm ${msg.user === 'You' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        {msg.user !== 'You' && <p className="text-xs font-semibold pb-1">{msg.user}</p>}
                        <p className="text-sm">{msg.text}</p>
                      </div>
                       {msg.user === 'You' && (
                        <Avatar className="h-9 w-9">
                           <AvatarFallback className="bg-primary/20 text-primary">{msg.avatar}</AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="flex items-center gap-2 mt-auto pt-4 border-t">
                <Input placeholder="Share a health tip..." className="flex-1"/>
                <Button>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
