'use server';

/**
 * @fileOverview AI-powered nail art suggestion tool.
 *
 * - suggestNailArt - A function that generates nail art design suggestions based on user descriptions.
 * - NailArtSuggestionInput - The input type for the suggestNailArt function.
 * - NailArtSuggestionOutput - The return type for the suggestNailArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NailArtSuggestionInputSchema = z.object({
  description: z.string().describe('A description of the desired nail art design.'),
});
export type NailArtSuggestionInput = z.infer<typeof NailArtSuggestionInputSchema>;

const NailArtSuggestionOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of nail art design suggestions.'),
});
export type NailArtSuggestionOutput = z.infer<typeof NailArtSuggestionOutputSchema>;

export async function suggestNailArt(input: NailArtSuggestionInput): Promise<NailArtSuggestionOutput> {
  return suggestNailArtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'nailArtSuggestionPrompt',
  input: {schema: NailArtSuggestionInputSchema},
  output: {schema: NailArtSuggestionOutputSchema},
  prompt: `You are an expert nail art designer. A user will describe their desired nail art, and you will provide them with design suggestions and examples.

Description: {{{description}}}

Provide at least 3 nail art design suggestions.`,
});

const suggestNailArtFlow = ai.defineFlow(
  {
    name: 'suggestNailArtFlow',
    inputSchema: NailArtSuggestionInputSchema,
    outputSchema: NailArtSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
