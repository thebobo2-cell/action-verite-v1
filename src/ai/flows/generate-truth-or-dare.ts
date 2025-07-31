// src/ai/flows/generate-truth-or-dare.ts
'use server';
/**
 * @fileOverview Generates truth or dare questions using AI.
 *
 * - generateTruthOrDare - A function that generates a truth or dare question.
 * - GenerateTruthOrDareInput - The input type for the generateTruthOrDare function.
 * - GenerateTruthOrDareOutput - The return type for the generateTruthOrDare function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTruthOrDareInputSchema = z.object({
  ageCategory: z
    .enum(['Couple', 'Simple', 'Chaud', 'Extreme', 'Adult (+18)', 'Charnelle +18ans'])
    .describe('The age category to generate the truth or dare question for.'),
  type: z.enum(['Truth', 'Dare']).describe('The type of question to generate.'),
  language: z.enum(['fr', 'en']).describe('The language for the generated question.'),
});
export type GenerateTruthOrDareInput = z.infer<typeof GenerateTruthOrDareInputSchema>;

const GenerateTruthOrDareOutputSchema = z.object({
  question: z.string().describe('The generated truth or dare question.'),
});
export type GenerateTruthOrDareOutput = z.infer<typeof GenerateTruthOrDareOutputSchema>;

export async function generateTruthOrDare(input: GenerateTruthOrDareInput): Promise<GenerateTruthOrDareOutput> {
  return generateTruthOrDareFlow(input);
}

const standardPrompt = ai.definePrompt({
  name: 'generateTruthOrDarePrompt',
  input: {schema: GenerateTruthOrDareInputSchema},
  output: {schema: GenerateTruthOrDareOutputSchema},
  prompt: `You are a truth and dare question generator. Generate a {{type}} question for the category '{{ageCategory}}' in {{language}}.`,
});

const adultPrompt = ai.definePrompt({
    name: 'generateAdultTruthOrDarePrompt',
    input: {schema: GenerateTruthOrDareInputSchema},
    output: {schema: GenerateTruthOrDareOutputSchema},
    prompt: `You are an expert truth and dare question generator for adults. Generate a daring, sexy, and erotic {{type}} question for the '{{ageCategory}}' category in {{language}}. The questions should be spicy, risqué, and push boundaries, suitable for adults seeking an erotic and intimate experience.`,
});

const carnalPrompt = ai.definePrompt({
    name: 'generateCarnalTruthOrDarePrompt',
    input: {schema: GenerateTruthOrDareInputSchema},
    output: {schema: GenerateTruthOrDareOutputSchema},
    prompt: `You are an expert in generating sensual and carnal dares for adults. Generate a {{type}} (dare) for the '{{ageCategory}}' category in {{language}}. The dare should be intimate and focused on sensuality, physical connection, and romantic exploration between partners. Avoid dares that are crude, vulgar, or overly explicit, focusing instead on building tension and intimacy.`,
});

const generateTruthOrDareFlow = ai.defineFlow(
  {
    name: 'generateTruthOrDareFlow',
    inputSchema: GenerateTruthOrDareInputSchema,
    outputSchema: GenerateTruthOrDareOutputSchema,
  },
  async input => {
    let promptToUse = standardPrompt;
    if (input.ageCategory === 'Adult (+18)') {
        promptToUse = adultPrompt;
    } else if (input.ageCategory === 'Charnelle +18ans') {
        promptToUse = carnalPrompt;
    }
    const {output} = await promptToUse(input);
    return output!;
  }
);
