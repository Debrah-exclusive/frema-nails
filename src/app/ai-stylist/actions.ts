"use server";

import {
  suggestNailArt,
  type NailArtSuggestionInput,
} from '@/ai/flows/nail-art-suggestion';

export async function suggestNailArtAction(input: NailArtSuggestionInput): Promise<{
  success: boolean;
  suggestions?: string[];
  error?: string;
}> {
  try {
    const result = await suggestNailArt(input);
    if (!result || !result.suggestions) {
      return { success: false, error: 'AI did not return any suggestions. Try rephrasing your description.' };
    }
    return { success: true, suggestions: result.suggestions };
  } catch (error) {
    console.error("Error in suggestNailArtAction:", error);
    return { success: false, error: 'An unexpected error occurred while generating suggestions. Please try again later.' };
  }
}
