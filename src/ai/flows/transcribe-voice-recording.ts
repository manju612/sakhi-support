'use server';

/**
 * @fileOverview A flow that transcribes voice recordings into text.
 *
 * - transcribeVoiceRecording - A function that handles the transcription process.
 * - TranscribeVoiceRecordingInput - The input type for the transcribeVoiceRecording function.
 * - TranscribeVoiceRecordingOutput - The return type for the transcribeVoiceRecording function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranscribeVoiceRecordingInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'A voice recording as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
});
export type TranscribeVoiceRecordingInput = z.infer<typeof TranscribeVoiceRecordingInputSchema>;

const TranscribeVoiceRecordingOutputSchema = z.object({
  transcription: z.string().describe('The transcribed text from the voice recording.'),
});
export type TranscribeVoiceRecordingOutput = z.infer<typeof TranscribeVoiceRecordingOutputSchema>;

export async function transcribeVoiceRecording(
  input: TranscribeVoiceRecordingInput
): Promise<TranscribeVoiceRecordingOutput> {
  return transcribeVoiceRecordingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'transcribeVoiceRecordingPrompt',
  input: {schema: TranscribeVoiceRecordingInputSchema},
  output: {schema: TranscribeVoiceRecordingOutputSchema},
  prompt: `Transcribe the following voice recording to text:\n\n{{media url=audioDataUri}}`,
});

const transcribeVoiceRecordingFlow = ai.defineFlow(
  {
    name: 'transcribeVoiceRecordingFlow',
    inputSchema: TranscribeVoiceRecordingInputSchema,
    outputSchema: TranscribeVoiceRecordingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
