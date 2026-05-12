'use server';
/**
 * @fileOverview This file implements a Genkit flow for personalized content discovery.
 * It allows users to describe their interests and receive recommendations for relevant articles,
 * viewpoints, or observations from Tobias's content repository.
 *
 * - personalizedContentDiscovery - The main function to call the content discovery flow.
 * - PersonalizedContentDiscoveryInput - The input type for the flow.
 * - PersonalizedContentDiscoveryOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// 1. Input Schema
const PersonalizedContentDiscoveryInputSchema = z.object({
  userInterests: z.string().describe('A description of the user\'s current interests, thoughts, or a problem they are contemplating.'),
});
export type PersonalizedContentDiscoveryInput = z.infer<typeof PersonalizedContentDiscoveryInputSchema>;

// 2. Output Schema
const ContentRecommendationSchema = z.object({
  title: z.string().describe('The title of the recommended content.'),
  type: z.enum(['Op-ed', 'Viewpoint', 'Note', 'Other']).describe('The type of content (e.g., Op-ed, Viewpoint, Note).'),
  summary: z.string().describe('A brief summary of why this content is relevant to the user\'s interests.'),
});

const PersonalizedContentDiscoveryOutputSchema = z.object({
  recommendations: z.array(ContentRecommendationSchema).describe('A list of recommended content pieces, 1 to 3 items.'),
  explanation: z.string().describe('A brief explanation of how these recommendations align with the user\'s interests.'),
});
export type PersonalizedContentDiscoveryOutput = z.infer<typeof PersonalizedContentDiscoveryOutputSchema>;

// Mock Content Repository (simulating a database of articles)
// In a real application, this data would likely come from a database or CMS.
const mockContentRepository = [
  {
    title: '菱傳媒網路民調專欄',
    type: 'Op-ed',
    description: '深入分析網路民調數據，探討社會議題背後的民意趨勢。',
  },
  {
    title: 'Taipei Times：Taiwan should learn from Canada 2025加拿大大選對台灣的啟示',
    type: 'Op-ed',
    description: '從加拿大大選的經驗，探討台灣在2025年大選中可以學習的啟示，以及其對台灣的可能影響。',
  },
  {
    title: '用真實體驗，測試一種不內捲、不內耗卻持續前進的生活方式',
    type: 'Viewpoint',
    description: 'Tobias個人對於如何在現代社會中，不被內捲內耗所困，同時又能持續成長的生活哲學與實踐。',
  },
  {
    title: '社群媒體的兩面刃：連接與孤立的悖論',
    type: 'Viewpoint',
    description: '深入探討社群媒體在現代社會中如何同時帶來更緊密的連結與深層的孤立的社會現象及其影響。',
  },
  {
    title: 'AI時代的倫理挑戰與人文關懷',
    type: 'Note',
    description: '針對人工智慧快速發展中，我們應當關注的倫理問題、潛在風險以及如何融入人文關懷的深度思考。',
  },
  {
    title: '如何在資訊爆炸時代保持清醒思考',
    type: 'Note',
    description: '分享一些個人在面對海量資訊時，如何篩選、判斷，並保持理性與批判性思維的方法與策略。',
  },
  {
    title: '品牌聲浪分析：如何在嘈雜市場中脫穎而出',
    type: 'Viewpoint',
    description: '分析品牌如何在充斥噪音的市場中建立獨特聲量，吸引目標受眾，並有效傳達品牌價值。',
  },
  {
    title: '從心理學看決策疲勞：為什麼我們總是做出糟糕的選擇',
    type: 'Note',
    description: '探討決策疲勞的心理機制，以及如何通過策略性規劃來減輕其負面影響，做出更優的選擇。',
  },
];

// 3. Prompt Definition
const personalizedContentDiscoveryPrompt = ai.definePrompt({
  name: 'personalizedContentDiscoveryPrompt',
  input: {schema: PersonalizedContentDiscoveryInputSchema},
  output: {schema: PersonalizedContentDiscoveryOutputSchema},
  prompt: `You are Tobias, a discerning social observer and analyst dedicated to helping individuals navigate a complex world with self-awareness and rational choice. Your goal is to recommend relevant articles, viewpoints, or observations from your content collection that resonate with the user's current thinking.

Here is the current content repository:
{{#each contentRepository}}
- Title: {{{title}}}
  Type: {{{type}}}
  Description: {{{description}}}
{{/each}}

The user's current interests or a problem they are contemplating is: "{{{userInterests}}}"

Based on the user's input and acting as Tobias, analyze the available content and recommend 1 to 3 pieces that are most relevant. For each recommendation, provide its exact title, type, and a concise summary explaining why it is relevant to the user's stated interests. Finally, provide an overall explanation of how your recommendations align with their interests, echoing Tobias's brand tonality (professional, warm, and insightful).
`,
});

// 4. Flow Definition
const personalizedContentDiscoveryFlow = ai.defineFlow(
  {
    name: 'personalizedContentDiscoveryFlow',
    inputSchema: PersonalizedContentDiscoveryInputSchema,
    outputSchema: PersonalizedContentDiscoveryOutputSchema,
  },
  async (input) => {
    // Pass the user's interests and the mock content repository to the prompt
    const {output} = await personalizedContentDiscoveryPrompt({
      userInterests: input.userInterests,
      contentRepository: mockContentRepository, // Inject the mock content as context for the prompt
    });

    if (!output) {
      throw new Error('Failed to get recommendations from the AI.');
    }

    return output;
  }
);

// 5. Wrapper function
export async function personalizedContentDiscovery(
  input: PersonalizedContentDiscoveryInput
): Promise<PersonalizedContentDiscoveryOutput> {
  return personalizedContentDiscoveryFlow(input);
}
