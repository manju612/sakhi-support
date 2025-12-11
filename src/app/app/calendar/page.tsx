
'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

type Event = {
  id: number;
  date: Date;
  title: string;
};

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [events, setEvents] = useState<Event[]>([]);
  const [eventTitle, setEventTitle] = useState('');
  const { toast } = useToast();

  const handleAddEvent = () => {
    if (eventTitle && date) {
      const newEvent: Event = {
        id: Date.now(),
        date: date,
        title: eventTitle,
      };
      setEvents([...events, newEvent]);
      setEventTitle('');
      toast({
        title: 'Event Added',
        description: `"${eventTitle}" on ${format(date, 'PPP')}.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select a date and enter an event title.',
      });
    }
  };

  const handleRemoveEvent = (eventId: number) => {
    const eventToRemove = events.find(e => e.id === eventId);
    setEvents(events.filter(event => event.id !== eventId));
    if (eventToRemove) {
        toast({
            title: "Event Removed",
            description: `"${eventToRemove.title}" has been removed.`,
        });
    }
  };

  const eventsForSelectedDate = events.filter(
    event => date && format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  ).sort((a,b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50">
      <AppHeader />
      <main className="container flex-1 py-8">
        <div className="mx-auto max-w-5xl">
            <div className="mb-8">
                <Link href="/app" className="text-sm text-primary hover:underline mb-2 inline-block">
                    &larr; Back to Dashboard
                </Link>
                <div className="flex items-center gap-4">
                    <CalendarIcon className="h-10 w-10 text-primary" />
                    <div>
                    <h1 className="text-3xl font-bold">My Calendar</h1>
                    <p className="text-muted-foreground">Keep track of your important dates and events.</p>
                    </div>
                </div>
            </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <Card>
                <CardContent className="p-2">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selectedDate) => setDate(selectedDate)}
                    className="w-full"
                    modifiers={{
                        hasEvent: events.map(e => e.date)
                    }}
                    modifiersStyles={{
                        hasEvent: {
                            textDecoration: 'underline',
                            fontWeight: 'bold',
                            textDecorationColor: 'hsl(var(--primary))'
                        }
                    }}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Event</CardTitle>
                  <CardDescription>
                    Select a date and add an event to your calendar.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="event-date">Date</Label>
                    <Input
                      id="event-date"
                      type="text"
                      value={date ? format(date, 'PPP') : 'No date selected'}
                      readOnly
                      disabled
                    />
                  </div>
                  <div>
                    <Label htmlFor="event-title">Event Title</Label>
                    <Input
                      id="event-title"
                      placeholder="e.g., Doctor's Appointment"
                      value={eventTitle}
                      onChange={e => setEventTitle(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleAddEvent} className="w-full">
                    <Plus className="mr-2 h-4 w-4" /> Add Event
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>
                    Events for {date ? format(date, 'MMMM do') : 'the selected date'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {eventsForSelectedDate.length > 0 ? (
                    <ul className="space-y-3">
                      {eventsForSelectedDate.map(event => (
                        <li
                          key={event.id}
                          className="flex items-center justify-between rounded-md bg-muted p-3 text-sm"
                        >
                          <span>{event.title}</span>
                           <Button variant="ghost" size="icon" onClick={() => handleRemoveEvent(event.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-center text-sm text-muted-foreground">
                      No events for this day.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
