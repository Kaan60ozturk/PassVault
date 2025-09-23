'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating secure and memorable password suggestions.
 *
 * The flow uses an LLM to create password suggestions based on user preferences for length and complexity.
 *
 * @fileOverview This file defines:
 * - `generateSecurePassword`: A function to generate secure password suggestions.
 * - `GenerateSecurePasswordInput`: The input type for the `generateSecurePassword` function.
 * - `GenerateSecurePasswordOutput`: The output type for the `generateSecurePassword` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSecurePasswordInputSchema = z.object({
  length: z
    .number()
    .min(8)
    .max(64)
    .default(12)
    .describe('The desired length of the password.'),
  complexity: z
    .string()
    .default('moderate')
    .describe(
      'The desired complexity of the password.  Can be low, moderate, or high.'
    ),
  hints: z
    .string()
    .optional()
    .describe(
      'Optional hints to make the password easier to remember, such as a favorite animal or a special date.'
    ),
});
export type GenerateSecurePasswordInput = z.infer<
  typeof GenerateSecurePasswordInputSchema
>;

const GenerateSecurePasswordOutputSchema = z.object({
  password: z
    .string()
    .describe('A secure and memorable password suggestion.'),
});
export type GenerateSecurePasswordOutput = z.infer<
  typeof GenerateSecurePasswordOutputSchema
>;

export async function generateSecurePassword(
  input: GenerateSecurePasswordInput
): Promise<GenerateSecurePasswordOutput> {
  return generateSecurePasswordFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSecurePasswordPrompt',
  input: {schema: GenerateSecurePasswordInputSchema},
  output: {schema: GenerateSecurePasswordOutputSchema},
  prompt: `You are a password expert, skilled at generating secure and memorable passwords.

  Based on the user's requirements, generate a single password suggestion.

  The password should be {{length}} characters long and have {{complexity}} complexity.

  Complexity is defined as:

  - low:  Use only lowercase letters and numbers.
  - moderate: Use lowercase letters, uppercase letters, and numbers.
  - high: Use lowercase letters, uppercase letters, numbers, and symbols.

  If the user has provided any hints, incorporate them into the password in a way that makes it easier to remember but still secure.  Hints: {{hints}}

  Return the password in the following JSON format:
  { "password": "your_generated_password" }
  `,
});

const generateSecurePasswordFlow = ai.defineFlow(
  {
    name: 'generateSecurePasswordFlow',
    inputSchema: GenerateSecurePasswordInputSchema,
    outputSchema: GenerateSecurePasswordOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
