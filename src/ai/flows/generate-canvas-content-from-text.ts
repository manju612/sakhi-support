'use server';
/**
 * @fileOverview Generates canvas content from a text description.
 *
 * - generateCanvasContentFromText - A function that generates canvas content from a text description.
 * - GenerateCanvasContentFromTextInput - The input type for the generateCanvasContentFromText function.
 * - GenerateCanvasContentFromTextOutput - The return type for the generateCanvasContentFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCanvasContentFromTextInputSchema = z.object({
  description: z.string().describe('A description of the image to generate.'),
});

export type GenerateCanvasContentFromTextInput = z.infer<
  typeof GenerateCanvasContentFromTextInputSchema
>;

const GenerateCanvasContentFromTextOutputSchema = z.object({
  imageUrl: z.string().describe('The generated image as a data URI.'),
});

export type GenerateCanvasContentFromTextOutput = z.infer<
  typeof GenerateCanvasContentFromTextOutputSchema
>;

export async function generateCanvasContentFromText(
  input: GenerateCanvasContentFromTextInput
): Promise<GenerateCanvasContentFromTextOutput> {
  return generateCanvasContentFromTextFlow(input);
}

const generateCanvasContentPrompt = ai.definePrompt({
  name: 'generateCanvasContentPrompt',
  input: {schema: GenerateCanvasContentFromTextInputSchema},
  output: {schema: GenerateCanvasContentFromTextOutputSchema},
  prompt: 'Generate an image based on the following description: {{{description}}}',
});

const generateCanvasContentFromTextFlow = ai.defineFlow(
  {
    name: 'generateCanvasContentFromTextFlow',
    inputSchema: GenerateCanvasContentFromTextInputSchema,
    outputSchema: GenerateCanvasContentFromTextOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.description,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    if (!media?.url) {
      throw new Error('No image was generated.');
    }
    return {imageUrl: media.url};
  }
);
