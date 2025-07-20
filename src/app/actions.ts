'use server';

import { generateTruthOrDare, GenerateTruthOrDareInput } from '@/ai/flows/generate-truth-or-dare';
import { z } from 'zod';

const actionInputSchema = z.object({
  ageCategory: z.enum(['Kids', 'Teens', 'Adults']),
  type: z.enum(['Truth', 'Dare']),
});

export async function getTruthOrDare(input: GenerateTruthOrDareInput) {
  const parsedInput = actionInputSchema.safeParse(input);
  if (!parsedInput.success) {
    throw new Error('Invalid input');
  }

  try {
    const result = await generateTruthOrDare(parsedInput.data);
    return result;
  } catch (error) {
    console.error('Error generating truth or dare:', error);
    // Return a fallback question in case of AI error
    return {
      question: parsedInput.data.type === 'Truth'
        ? 'Quel est ton plus grand secret ?'
        : 'Fais 10 pompes.',
    };
  }
}
