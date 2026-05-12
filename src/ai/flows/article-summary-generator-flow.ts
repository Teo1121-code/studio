'use server';
/**
 * @fileOverview An AI agent that generates a concise summary of an article or social observation.
 *
 * - articleSummaryGenerator - A function that handles the article summary generation process.
 * - ArticleSummaryGeneratorInput - The input type for the articleSummaryGenerator function.
 * - ArticleSummaryGeneratorOutput - The return type for the articleSummaryGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSummaryGeneratorInputSchema = z.object({
  articleContent: z.string().describe('The full content of the article or social observation to summarize.'),
});
export type ArticleSummaryGeneratorInput = z.infer<typeof ArticleSummaryGeneratorInputSchema>;

const ArticleSummaryGeneratorOutputSchema = z.object({
  summary: z.string().describe('A concise, AI-generated summary of the article.'),
});
export type ArticleSummaryGeneratorOutput = z.infer<typeof ArticleSummaryGeneratorOutputSchema>;

export async function articleSummaryGenerator(input: ArticleSummaryGeneratorInput): Promise<ArticleSummaryGeneratorOutput> {
  return articleSummaryGeneratorFlow(input);
}

const summaryPrompt = ai.definePrompt({
  name: 'articleSummaryPrompt',
  input: {schema: ArticleSummaryGeneratorInputSchema},
  output: {schema: ArticleSummaryGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing articles and social observations.
Your goal is to provide a concise, key-point summary of the provided content, allowing a busy reader to quickly grasp the main ideas and decide if they want to read the full content.

Summarize the following content, focusing on the core message and most important details:

Content:
{{articleContent}}`,
});

const articleSummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'articleSummaryGeneratorFlow',
    inputSchema: ArticleSummaryGeneratorInputSchema,
    outputSchema: ArticleSummaryGeneratorOutputSchema,
  },
  async input => {
    const {output} = await summaryPrompt(input);
    return output!;
  }
);
