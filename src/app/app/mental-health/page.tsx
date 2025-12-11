
"use client";

import { useState } from 'react';
import { AppHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, User, Lightbulb, Send, Laugh, Palette, Music } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from 'next/image';
import { generateChatResponse } from '@/ai/flows/generate-chat-response';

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

const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "I told my wife she should embrace her mistakes. She gave me a hug.",
    "Why don't skeletons fight each other? They don't have the guts.",
    "What do you call a fake noodle? An Impasta!",
];

const comics = [
    { src: "https://picsum.photos/seed/comic1/600/400", alt: "A funny comic strip about a cat." },
    { src: "https://picsum.photos/seed/comic2/600/400", alt: "A comic about the challenges of working from home." },
    { src: "https://picsum.photos/seed/comic3/600/400", alt: "A lighthearted comic about friendship." },
];

export default function MentalHealthPage() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Hello! I'm your AI companion. How are you feeling today?" }
  ]);
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState("Click the button to get a quick stress-relief tip.");
  const [joke, setJoke] = useState("Click the button for a little laugh!");
  const [comic, setComic] = useState(comics[0]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === '' || isAiTyping) return;

    const userMessage = { from: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsAiTyping(true);

    try {
      const response = await generateChatResponse({ userMessage: input });
      const aiResponse = { from: 'ai', text: response.response };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error generating AI response:", error);
      const errorResponse = { from: 'ai', text: "I'm sorry, I'm having trouble responding right now. Please try again later." };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsAiTyping(false);
    }
  };

  const getNewSuggestion = () => {
    const newSuggestion = stressBusterSuggestions[Math.floor(Math.random() * stressBusterSuggestions.length)];
    setSuggestion(newSuggestion);
  };
  
  const getNewJoke = () => {
    const newJoke = jokes[Math.floor(Math.random() * jokes.length)];
    setJoke(newJoke);
  };

  const getNewComic = () => {
    const currentComicIndex = comics.findIndex(c => c.src === comic.src);
    const newComic = comics[(currentComicIndex + 1) % comics.length];
    setComic(newComic);
  }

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
          
          <Tabs defaultValue="chat" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
                <TabsTrigger value="chat"><User className="w-4 h-4 mr-2"/>Chat</TabsTrigger>
                <TabsTrigger value="stress"><Lightbulb className="w-4 h-4 mr-2"/>Stress Buster</TabsTrigger>
                <TabsTrigger value="jokes"><Laugh className="w-4 h-4 mr-2"/>Jokes</TabsTrigger>
                <TabsTrigger value="comics"><Palette className="w-4 h-4 mr-2"/>Comics</TabsTrigger>
                <TabsTrigger value="music"><Music className="w-4 h-4 mr-2"/>Calm Music</TabsTrigger>
            </TabsList>
            <TabsContent value="chat">
                 <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>AI Companion</CardTitle>
                        <CardDescription>Chat about your feelings in a safe space. This is not a substitute for professional medical advice.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <ScrollArea className="h-96 w-full pr-4 mb-4">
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
                            {isAiTyping && (
                               <div className="flex items-start gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback><Bot /></AvatarFallback>
                                    </Avatar>
                                    <div className="rounded-lg px-3 py-2 max-w-xs bg-muted">
                                        <p className="text-sm">Typing...</p>
                                    </div>
                                </div>
                            )}
                            </div>
                        </ScrollArea>
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2 mt-auto">
                            <Input 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                disabled={isAiTyping}
                            />
                            <Button type="submit" size="icon" disabled={isAiTyping}>
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="stress">
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Stress Buster</CardTitle>
                        <CardDescription>Feeling overwhelmed? Try a quick relaxation exercise.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center text-center pt-6">
                        <div className="p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-lg mb-6 w-full min-h-[120px] flex items-center justify-center">
                            <p className="text-muted-foreground">{suggestion}</p>
                        </div>
                        <Button onClick={getNewSuggestion}>
                            Get a New Suggestion
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
             <TabsContent value="jokes">
                <Card>
                    <CardHeader>
                        <CardTitle>Daily Dose of Laughter</CardTitle>
                        <CardDescription>A little humor to brighten your day.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center text-center pt-6">
                        <div className="p-6 bg-green-50 border-2 border-dashed border-green-200 rounded-lg mb-6 w-full min-h-[120px] flex items-center justify-center">
                            <p className="text-muted-foreground">{joke}</p>
                        </div>
                        <Button onClick={getNewJoke}>
                            Tell Me a Joke
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
             <TabsContent value="comics">
                <Card>
                    <CardHeader>
                        <CardTitle>Lighthearted Comics</CardTitle>
                        <CardDescription>A visual treat to bring a smile to your face.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center text-center pt-6">
                        <div className="p-2 bg-purple-50 border-2 border-dashed border-purple-200 rounded-lg mb-6 w-full">
                           <Image src={comic.src} alt={comic.alt} width={600} height={400} className="rounded-md" data-ai-hint="funny comic" />
                        </div>
                        <Button onClick={getNewComic}>
                            Next Comic
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="music">
                <Card>
                    <CardHeader>
                        <CardTitle>Calm Music</CardTitle>
                        <CardDescription>Relax and unwind with some soothing sounds.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center text-center pt-6">
                        <div className="p-6 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg mb-6 w-full min-h-[120px] flex flex-col items-center justify-center">
                             <Music className="w-10 h-10 text-blue-500 mb-4" />
                             <p className="text-muted-foreground mb-4">Take a moment to listen to some calming music. Find a comfortable spot, close your eyes, and let the sounds wash over you.</p>
                             <audio controls className="w-full">
                                <source src="https://firebasestorage.googleapis.com/v0/b/genkit-llm-tools.appspot.com/o/studio-samples%2Fcalm-music.mp3?alt=media&token=8a4f9a5a-6e5c-4a31-952a-9e1b2f4f3e7e" type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
