"use client";

import { useState } from 'react';
import { AppHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Map, UserPlus, Siren, Phone, Share2, Mic, AlertTriangle } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

export default function WomenSafetyPage() {
  const { toast } = useToast();
  const [isTracking, setIsTracking] = useState(false);

  const handleStartTracking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsTracking(true);
    toast({
      title: "Trip Started",
      description: "We are now monitoring your trip. Stay safe!",
    });
  };
  
  const handleStopTracking = () => {
    setIsTracking(false);
    toast({
      title: "Trip Ended",
      description: "Your trip tracking has been stopped.",
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 mb-8">
            <Shield className="w-10 h-10 text-red-500" />
            <div>
              <h1 className="text-3xl font-bold">Women Safety</h1>
              <p className="text-muted-foreground">Your personal safety toolkit.</p>
            </div>
          </div>

          <Card className="mb-8 bg-red-50 border-red-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Siren className="h-6 w-6" /> SOS Emergency</CardTitle>
               <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="lg" variant="destructive">
                    <AlertTriangle className="mr-2 h-5 w-5" /> SOS
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Activate SOS?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will immediately send an alert with your current location to your trusted contacts and the nearest police station. Are you sure you want to proceed?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => toast({ title: "SOS Activated!", description: "Alerts have been sent to your trusted contacts and authorities."})}
                    >
                      Confirm SOS
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                In case of an emergency, press the SOS button to instantly notify your trusted contacts and authorities. You can also use the voice command <span className="font-semibold text-red-600">"Help Me"</span>.
              </p>
               <div className="flex items-center gap-2 mt-4 text-sm text-red-500 font-medium">
                  <Mic className="h-4 w-4" /> 
                  <span>Voice command: "Help Me"</span>
                </div>
            </CardContent>
          </Card>
          
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Map className="h-6 w-6" /> Travel Companion</CardTitle>
              <CardDescription>
                Share your live location with trusted contacts while traveling. We'll monitor your route for any unusual activity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isTracking ? (
                <div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                    <p className="font-semibold text-blue-800">Tracking in progress...</p>
                    <p className="text-sm text-muted-foreground mb-4">MysterAI is monitoring your route.</p>
                     <Button variant="outline" onClick={handleStopTracking}>Stop Trip</Button>
                  </div>
                   <div className="mt-4 flex justify-center">
                      <Button>
                        <Share2 className="mr-2 h-4 w-4"/>
                        Share Live Location
                      </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleStartTracking} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="from">From</Label>
                    <Input id="from" placeholder="Enter starting point" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="to">To</Label>
                    <Input id="to" placeholder="Enter destination" required />
                  </div>
                  <Button type="submit" className="w-full">Start Trip</Button>
                </form>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><UserPlus className="h-6 w-6" /> Trusted Contacts</CardTitle>
              <CardDescription>Manage the contacts who will be notified in an emergency.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"><Phone /></div>
                    <div>
                      <p className="font-medium">Mom</p>
                      <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Remove</Button>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"><Phone /></div>
                    <div>
                      <p className="font-medium">Dad</p>
                      <p className="text-sm text-muted-foreground">+91 98765 43211</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Remove</Button>
                </div>
              </div>
              <Button variant="outline" className="mt-6 w-full">
                <UserPlus className="mr-2 h-4 w-4" />
                Add New Contact
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
