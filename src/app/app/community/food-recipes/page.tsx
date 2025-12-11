
"use client";

import { AppHeader } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Utensils, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const chatMessages = [
    { user: 'Rina', avatar: 'R', text: "Does anyone have a good recipe for Palak Paneer? I'm craving it!" },
    { user: 'Amit', avatar: 'A', text: "Oh, I have a great one! The trick is to blanch the spinach with a pinch of sugar to keep the green color vibrant." },
    { user: 'You', avatar: 'Y', text: "That's a great tip, Amit! I'd love to see the full recipe if you don't mind sharing." },
    { user: 'Pooja', avatar: 'P', text: "I'm looking for easy lunchbox ideas for my kids. Something healthy but quick. Any suggestions?" },
    { user: 'Rina', avatar: 'R', text: "Pooja, mini vegetable uttapams are a lifesaver for me. You can make the batter ahead of time." },
    { user: 'Amit', avatar: 'A', text: "For the Palak Paneer: Sauté onions, ginger, and garlic. Add tomatoes and spices. Blend the blanched spinach into a puree, add it to the masala, and then gently fold in the paneer cubes. Simmer for 5 mins. So good!" },
];

export default function FoodRecipesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-orange-50/30">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link href="/app/community" className="text-sm text-primary hover:underline mb-2 inline-block flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Community Hub
            </Link>
            <div className="flex items-center gap-4">
              <Utensils className="w-10 h-10 text-orange-500" />
              <div>
                <h1 className="text-3xl font-bold">Food & Recipes</h1>
                <p className="text-muted-foreground">Share your favorite recipes and delicious food discoveries.</p>
              </div>
            </div>
          </div>

          <Card className="flex flex-col h-[70vh]">
            <CardHeader>
              <CardTitle>Welcome to the Food & Recipes Chat!</CardTitle>
              <CardDescription>Share your culinary creations and get inspiration for your next meal.</CardDescription>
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
                <Input placeholder="Share a recipe or a food tip..." className="flex-1"/>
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
