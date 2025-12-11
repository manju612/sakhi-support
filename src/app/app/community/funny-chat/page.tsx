"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const chatMessages = [
    { user: 'Priya', avatar: 'P', text: "Why did the scarecrow win an award? Because he was outstanding in his field! 😂" },
    { user: 'Aisha', avatar: 'A', text: "Haha, that's a good one! I've got one: Why don't scientists trust atoms? Because they make up everything!" },
    { user: 'You', avatar: 'Y', text: "🤣 These are great! Here's mine: What do you call a fake noodle? An Impasta!" },
    { user: 'Sunita', avatar: 'S', text: "An Impasta! I'm stealing that one. My kids will love it." },
    { user: 'Priya', avatar: 'P', text: "Perfect for dad jokes! Anyone have a funny story from their week?" },
    { user: 'Aisha', avatar: 'A', text: "Oh, I do! My cat tried to 'help' me fold laundry yesterday. It ended with more cat hair on the clothes than before I washed them." },
];

export default function FunnyChatPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-amber-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/community" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Community Hub
            </Link>
            <div className="flex items-center gap-4">
              <MessageCircle className="w-10 h-10 text-amber-500" />
              <div>
                <h1 className="text-3xl font-bold">Funny Chat</h1>
                <p className="text-muted-foreground">Share a laugh and brighten your day.</p>
              </div>
            </div>
          </div>

          <Card className="flex flex-col h-[70vh]">
            <CardHeader>
              <CardTitle>Welcome to the Funny Chat!</CardTitle>
              <CardDescription>Keep it light, keep it fun. Let's share some jokes!</CardDescription>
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
                <Input placeholder="Type your funny message..." className="flex-1"/>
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
