'use server';

/**
 * @fileOverview This file contains a Genkit flow for providing feedback on password strength.
 *
 * - passwordStrengthFeedback - An async function that takes a password as input and returns feedback on its strength.
 * - PasswordStrengthFeedbackInput - The input type for the passwordStrengthFeedback function.
 * - PasswordStrengthFeedbackOutput - The output type for the passwordStrengthFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PasswordStrengthFeedbackInputSchema = z.object({
  password: z.string().describe('The password to be evaluated.'),
});
export type PasswordStrengthFeedbackInput = z.infer<
  typeof PasswordStrengthFeedbackInputSchema
>;

const PasswordStrengthFeedbackOutputSchema = z.object({
  strength: z
    .string()
    .describe(
      'A qualitative assessment of the password strength (e.g., Weak, Moderate, Strong).'
    ),
  feedback: z
    .string()
    .describe(
      'Specific suggestions for improving the password, if applicable.'
    ),
});
export type PasswordStrengthFeedbackOutput = z.infer<
  typeof PasswordStrengthFeedbackOutputSchema
>;

export async function passwordStrengthFeedback(
  input: PasswordStrengthFeedbackInput
): Promise<PasswordStrengthFeedbackOutput> {
  return passwordStrengthFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'passwordStrengthFeedbackPrompt',
  input: {schema: PasswordStrengthFeedbackInputSchema},
  output: {schema: PasswordStrengthFeedbackOutputSchema},
  prompt: `You are a password security expert. Evaluate the strength of the given password and provide feedback.

Password: {{{password}}}

Respond with a strength assessment (Weak, Moderate, Strong) and specific, actionable suggestions for improvement, if the password is not already strong.  The strength assessment should be based on length, character diversity, and other common factors affecting password security.  The feedback should be tailored to the specific weaknesses of the password.  Keep your response concise and easy to understand.

Strength:
{{{strength}}}
Feedback:
{{{feedback}}}`,
});

const passwordStrengthFeedbackFlow = ai.defineFlow(
  {
    name: 'passwordStrengthFeedbackFlow',
    inputSchema: PasswordStrengthFeedbackInputSchema,
    outputSchema: PasswordStrengthFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
