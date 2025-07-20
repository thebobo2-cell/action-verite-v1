// src/ai/flows/filter-age-appropriate-content.ts
'use server';

/**
 * @fileOverview This file contains a Genkit flow that filters AI-generated content (truths and dares) based on the selected age category.
 *
 * The flow ensures that the generated content is always appropriate for the chosen age group (Kids, Teens, Adults).
 *
 * @interface FilterAgeAppropriateContentInput - Defines the input schema for the flow, including the content to filter and the age category.
 * @interface FilterAgeAppropriateContentOutput - Defines the output schema for the flow, containing the filtered content.
 * @function filterAgeAppropriateContent - The main function that orchestrates the content filtering process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AgeCategorySchema = z.enum(['Kids', 'Teens', 'Adults']);
export type AgeCategory = z.infer<typeof AgeCategorySchema>;

const FilterAgeAppropriateContentInputSchema = z.object({
  content: z.string().describe('The AI-generated content (truth or dare) to be filtered.'),
  ageCategory: AgeCategorySchema.describe('The age category for which the content should be appropriate (Kids, Teens, Adults).'),
});
export type FilterAgeAppropriateContentInput = z.infer<typeof FilterAgeAppropriateContentInputSchema>;

const FilterAgeAppropriateContentOutputSchema = z.object({
  filteredContent: z.string().describe('The filtered content, adjusted to be appropriate for the specified age category.'),
});
export type FilterAgeAppropriateContentOutput = z.infer<typeof FilterAgeAppropriateContentOutputSchema>;

export async function filterAgeAppropriateContent(input: FilterAgeAppropriateContentInput): Promise<FilterAgeAppropriateContentOutput> {
  return filterAgeAppropriateContentFlow(input);
}

const filterAgeAppropriateContentPrompt = ai.definePrompt({
  name: 'filterAgeAppropriateContentPrompt',
  input: {schema: FilterAgeAppropriateContentInputSchema},
  output: {schema: FilterAgeAppropriateContentOutputSchema},
  prompt: `You are an AI content filter that specializes in making sure content is age appropriate.

You will receive a piece of content (truth or dare) and an age category (Kids, Teens, Adults).

Your goal is to adjust the content, if necessary, to ensure it is appropriate for the given age category. If the content is already appropriate, you should return it as is.

Content: {{{content}}}
Age Category: {{{ageCategory}}}

Filtered Content:`,
});

const filterAgeAppropriateContentFlow = ai.defineFlow(
  {
    name: 'filterAgeAppropriateContentFlow',
    inputSchema: FilterAgeAppropriateContentInputSchema,
    outputSchema: FilterAgeAppropriateContentOutputSchema,
  },
  async input => {
    const {output} = await filterAgeAppropriateContentPrompt(input);
    return {
      filteredContent: output!.filteredContent,
    };
  }
);
