'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing key information from a referral document.
 *
 * - summarizeReferralDocument - A function that takes referral document text as input and returns a summary.
 * - SummarizeReferralDocumentInput - The input type for the summarizeReferralDocument function.
 * - SummarizeReferralDocumentOutput - The return type for the summarizeReferralDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeReferralDocumentInputSchema = z.object({
  referralText: z.string().describe('The text content extracted from the referral document.'),
});
export type SummarizeReferralDocumentInput = z.infer<
  typeof SummarizeReferralDocumentInputSchema
>;

const SummarizeReferralDocumentOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the key information in the referral document.'),
});
export type SummarizeReferralDocumentOutput = z.infer<
  typeof SummarizeReferralDocumentOutputSchema
>;

export async function summarizeReferralDocument(
  input: SummarizeReferralDocumentInput
): Promise<SummarizeReferralDocumentOutput> {
  return summarizeReferralDocumentFlow(input);
}

const summarizeReferralDocumentPrompt = ai.definePrompt({
  name: 'summarizeReferralDocumentPrompt',
  input: {schema: SummarizeReferralDocumentInputSchema},
  output: {schema: SummarizeReferralDocumentOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing referral documents.

  Please provide a concise summary of the key information in the following referral document text.

  Referral Text:
  {{referralText}}`,
});

const summarizeReferralDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeReferralDocumentFlow',
    inputSchema: SummarizeReferralDocumentInputSchema,
    outputSchema: SummarizeReferralDocumentOutputSchema,
  },
  async input => {
    const {output} = await summarizeReferralDocumentPrompt(input);
    return output!;
  }
);
