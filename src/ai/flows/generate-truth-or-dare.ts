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
    .enum(['Couple', 'Simple', 'Chaud', 'Extreme', 'Adult (+18)'])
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

const prompt = ai.definePrompt({
  name: 'generateTruthOrDarePrompt',
  input: {schema: GenerateTruthOrDareInputSchema},
  output: {schema: GenerateTruthOrDareOutputSchema},
  prompt: `You are a truth and dare question generator. Generate a {{type}} question for the category '{{ageCategory}}' in {{language}}.`,
});

const generateTruthOrDareFlow = ai.defineFlow(
  {
    name: 'generateTruthOrDareFlow',
    inputSchema: GenerateTruthOrDareInputSchema,
    outputSchema: GenerateTruthOrDareOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
