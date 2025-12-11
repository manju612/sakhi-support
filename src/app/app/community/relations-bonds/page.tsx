"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const chatMessages = [
    { user: 'Meera', avatar: 'M', text: "How do you all maintain friendships when life gets so busy? I'm struggling to keep up." },
    { user: 'Kavita', avatar: 'K', text: "I feel that! I've started scheduling short weekly calls with my closest friends. Even 15 minutes makes a difference." },
    { user: 'You', avatar: 'Y', text: "That's a great tip, Kavita! I've been trying to be more intentional with little things, like sending a quick 'thinking of you' text." },
    { user: 'Anjali', avatar: 'A', text: "Yes! It's about quality over quantity. A meaningful conversation is better than a dozen quick 'likes' on social media." },
    { user: 'Meera', avatar: 'M', text: "So true. It's easy to get caught in the social media trap and feel connected without actually connecting." },
    { user: 'Kavita', avatar: 'K', text: "Exactly. Also, being there for the big moments and the small ones. That's what really strengthens a bond." },
];

export default function RelationsBondsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-purple-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/community" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Community Hub
            </Link>
            <div className="flex items-center gap-4">
              <Users className="w-10 h-10 text-purple-500" />
              <div>
                <h1 className="text-3xl font-bold">Relations & Bonds</h1>
                <p className="text-muted-foreground">Discuss relationships, friendships, and family connections.</p>
              </div>
            </div>
          </div>

          <Card className="flex flex-col h-[70vh]">
            <CardHeader>
              <CardTitle>Welcome to the Relations & Bonds Chat!</CardTitle>
              <CardDescription>Share experiences and support each other in nurturing meaningful connections.</CardDescription>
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
                <Input placeholder="Share your thoughts..." className="flex-1"/>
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
