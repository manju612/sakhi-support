
"use client";

import { useState } from 'react';
import { AppHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, User, Lightbulb, Send } from 'lucide-react';
import Link from 'next/link';

const stressBusterSuggestions = [
  "Take 5 deep breaths, in through your nose and out through your mouth.",
  "Listen to your favorite calming song.",
  "Stretch your body for a few minutes.",
  "Write down three things you are grateful for.",
  "Go for a short walk, even if it's just around the room.",
  "Drink a glass of water.",
  "Close your eyes and visualize a peaceful place.",
  "Do a quick 5-minute guided meditation.",
  "Tense and then relax each muscle group in your body.",
  "Step away from your screen for 10 minutes."
];

export default function MentalHealthPage() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Hello! I'm your AI companion. How are you feeling today?" }
  ]);
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState("Click the button to get a quick stress-relief tip.");

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { from: 'user', text: input };
    const aiResponse = { from: 'ai', text: "Thank you for sharing. Remember to be kind to yourself." };

    setMessages([...messages, userMessage, aiResponse]);
    setInput('');
  };

  const getNewSuggestion = () => {
    const newSuggestion = stressBusterSuggestions[Math.floor(Math.random() * stressBusterSuggestions.length)];
    setSuggestion(newSuggestion);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <Link href="/app" className="text-sm text-primary hover:underline mb-2 inline-block">
                &larr; Back to Dashboard
            </Link>
            <div className="flex items-center gap-4">
                <Bot className="w-10 h-10 text-blue-500" />
                <div>
                <h1 className="text-3xl font-bold">AI Mental Health Support</h1>
                <p className="text-muted-foreground">Your companion for emotional well-being.</p>
                </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>AI Companion</CardTitle>
                <CardDescription>Chat about your feelings in a safe space. This is not a substitute for professional medical advice.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ScrollArea className="h-72 w-full pr-4 mb-4">
                    <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.from === 'user' ? 'justify-end' : ''}`}>
                        {msg.from === 'ai' && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={`rounded-lg px-3 py-2 max-w-xs ${msg.from === 'ai' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                         {msg.from === 'user' && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><User /></AvatarFallback>
                            </Avatar>
                        )}
                        </div>
                    ))}
                    </div>
                </ScrollArea>
                <form onSubmit={handleSendMessage} className="flex items-center gap-2 mt-auto">
                    <Input 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                    />
                    <Button type="submit" size="icon">
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stress Buster</CardTitle>
                <CardDescription>Feeling overwhelmed? Try a quick relaxation exercise.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center text-center h-full">
                <div className="p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-lg mb-6">
                    <Lightbulb className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                    <p className="text-muted-foreground">{suggestion}</p>
                </div>
                <Button onClick={getNewSuggestion}>
                    Get a New Suggestion
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
