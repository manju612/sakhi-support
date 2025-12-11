"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Mic, Square, Trash2, Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { transcribeVoiceRecording } from '@/ai/flows/transcribe-voice-recording';
import { generateCanvasContentFromText } from '@/ai/flows/generate-canvas-content-from-text';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AppHeader } from '@/components/header';

const initialCanvasImage = PlaceHolderImages.find(img => img.id === 'initial-canvas');

export default function SakhiSupportPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const [transcription, setTranscription] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(initialCanvasImage?.imageUrl || 'https://picsum.photos/seed/canvas-placeholder/600/600');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.stream) {
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    resetAudio();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      const audioChunks: Blob[] = [];

      recorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64data = reader.result as string;
          setAudioDataUri(base64data);
          handleTranscription(base64data);
        };
        stream.getTracks().forEach(track => track.stop());
      };
      
      recorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prevTime => prevTime + 1);
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        variant: 'destructive',
        title: 'Microphone Error',
        description: 'Could not access microphone. Please check permissions.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const handleTranscription = async (dataUri: string) => {
    setIsTranscribing(true);
    setTranscription('');
    try {
      const result = await transcribeVoiceRecording({ audioDataUri: dataUri });
      setTranscription(result.transcription);
    } catch (error) {
      console.error('Transcription error:', error);
      toast({
        variant: 'destructive',
        title: 'Transcription Failed',
        description: 'Could not transcribe the audio. Please try again.',
      });
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleImageGeneration = async () => {
    if (!transcription) {
      toast({
        title: 'No Description',
        description: 'Please provide a description to generate an image.',
        variant: 'destructive',
      });
      return;
    }
    setIsGenerating(true);
    // Keep old image during load for better UX, or use placeholder
    // setImageUrl(initialCanvasImage?.imageUrl || 'https://picsum.photos/seed/canvas-placeholder/600/600');
    try {
      const result = await generateCanvasContentFromText({ description: transcription });
      setImageUrl(result.imageUrl);
    } catch (error) {
      console.error('Image generation error:', error);
      toast({
        variant: 'destructive',
        title: 'Image Generation Failed',
        description: 'Could not generate the image. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const resetAudio = () => {
    setAudioDataUri(null);
    setTranscription('');
  };

  const resetAll = () => {
    resetAudio();
    setImageUrl(initialCanvasImage?.imageUrl || 'https://picsum.photos/seed/canvas-placeholder/600/600');
    setIsRecording(false);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
    setRecordingTime(0);
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const isLoading = isTranscribing || isGenerating;

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container py-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            <div className="flex flex-col gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">1</span>
                    Record your thoughts
                  </CardTitle>
                  <CardDescription>
                    Press the mic to describe the image you want to create.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 pt-2">
                  <Button
                    size="lg"
                    className={`h-20 w-20 rounded-full transition-all duration-300 ${isRecording ? 'bg-destructive hover:bg-destructive/90 animate-pulse' : ''}`}
                    onClick={isRecording ? stopRecording : startRecording}
                    disabled={isLoading}
                    aria-label={isRecording ? "Stop recording" : "Start recording"}
                  >
                    {isRecording ? <Square size={32} /> : <Mic size={32} />}
                  </Button>
                  {isRecording && (
                      <div className="text-lg font-mono text-muted-foreground">
                          {formatTime(recordingTime)}
                      </div>
                  )}
                  {audioDataUri && !isTranscribing && (
                    <div className="w-full flex flex-col items-center gap-2 animate-in fade-in duration-500">
                       <audio controls src={audioDataUri} className="w-full" />
                       <Button variant="ghost" size="sm" onClick={resetAudio}>
                         <Trash2 className="mr-2 h-4 w-4" />
                         Clear Recording
                       </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className={(audioDataUri || transcription) ? 'animate-in fade-in duration-500' : 'opacity-50 pointer-events-none'}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">2</span>
                    Refine your vision
                  </CardTitle>
                  <CardDescription>
                    Edit the transcribed text to perfect the description for the AI.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <Textarea
                    placeholder={isTranscribing ? "Listening and transcribing..." : "Your transcribed text will appear here..."}
                    value={transcription}
                    onChange={(e) => setTranscription(e.target.value)}
                    rows={5}
                    disabled={isTranscribing || !audioDataUri}
                  />
                  <Button onClick={handleImageGeneration} disabled={isLoading || !transcription}>
                    {isGenerating ? <Loader2 className="animate-spin" /> : <Wand2 />}
                    Generate Canvas
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="sticky top-24">
              <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Your Canvas</CardTitle>
                            <CardDescription>The AI-generated image appears here.</CardDescription>
                        </div>
                        <Button variant="outline" size="icon" onClick={resetAll} disabled={isLoading} aria-label="Start Over">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-square w-full rounded-lg bg-muted overflow-hidden relative border shadow-inner">
                    {isGenerating && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm z-10 animate-in fade-in duration-300">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="sr-only">Generating image...</p>
                      </div>
                    )}
                     <Image
                      key={imageUrl}
                      src={imageUrl}
                      alt={transcription || 'Generated canvas image'}
                      fill
                      className="object-cover transition-all duration-500 animate-in fade-in"
                      data-ai-hint="abstract art"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
