// src/ai/flows/interpret-referral-specialization.ts
'use server';
/**
 * @fileOverview Interprets the specialization of the referred doctor from the referral document content.
 *
 * - interpretReferralSpecialization - A function that interprets the referral specialization.
 * - InterpretReferralSpecializationInput - The input type for the interpretReferralSpecialization function.
 * - InterpretReferralSpecializationOutput - The return type for the interpretReferralSpecialization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretReferralSpecializationInputSchema = z.object({
  documentContent: z
    .string()
    .describe("The text content of the referral document."),
});
export type InterpretReferralSpecializationInput =
  z.infer<typeof InterpretReferralSpecializationInputSchema>;

const InterpretReferralSpecializationOutputSchema = z.object({
  specialization: z
    .string()
    .describe("The interpreted specialization of the referred doctor."),
  confidenceLevel: z
    .number()
    .describe("A number between 0 and 1 indicating the confidence level in the specialization interpretation."),
});
export type InterpretReferralSpecializationOutput =
  z.infer<typeof InterpretReferralSpecializationOutputSchema>;

export async function interpretReferralSpecialization(
  input: InterpretReferralSpecializationInput
): Promise<InterpretReferralSpecializationOutput> {
  return interpretReferralSpecializationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretReferralSpecializationPrompt',
  input: {schema: InterpretReferralSpecializationInputSchema},
  output: {schema: InterpretReferralSpecializationOutputSchema},
  prompt: `You are an AI assistant specialized in understanding medical referral documents.
Given the content of a referral document, determine the specialization of the doctor being referred to.

Document Content: {{{documentContent}}}

Respond with the doctor's specialization and a confidence level (0 to 1) for your interpretation.
Consider keywords, phrases, and context within the document to accurately identify the specialization.
Ensure that the specialization is a recognized medical field.
`,
});

const interpretReferralSpecializationFlow = ai.defineFlow(
  {
    name: 'interpretReferralSpecializationFlow',
    inputSchema: InterpretReferralSpecializationInputSchema,
    outputSchema: InterpretReferralSpecializationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
