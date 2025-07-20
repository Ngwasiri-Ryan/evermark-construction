'use server';

/**
 * @fileOverview AI-powered analyzer for contact form messages.
 *
 * - analyzeContactFormMessage - Analyzes a contact form message and either requests more details or summarizes it into categories.
 * - AnalyzeContactFormMessageInput - The input type for the analyzeContactFormMessage function.
 * - AnalyzeContactFormMessageOutput - The return type for the analyzeContactFormMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContactFormMessageInputSchema = z.object({
  message: z
    .string()
    .describe('The message from the contact form.'),
});
export type AnalyzeContactFormMessageInput = z.infer<typeof AnalyzeContactFormMessageInputSchema>;

const AnalyzeContactFormMessageOutputSchema = z.object({
  actionNeeded: z
    .enum(['requestMoreDetails', 'summarize'])
    .describe(
      'Whether the message requires more details or can be summarized.'
    ),
  detailsRequested: z
    .string()
    .optional()
    .describe(
      'If actionNeeded is requestMoreDetails, what details should be requested.'
    ),
  summary: z
    .object({
      projectType: z.string().optional().describe('The type of construction project.'),
      budget: z.string().optional().describe('The budget for the project.'),
      timeline: z.string().optional().describe('The timeline for the project.'),
      other: z.string().optional().describe('Any other relevant information.'),
    })
    .optional()
    .describe('If actionNeeded is summarize, a summary of the message.'),
});
export type AnalyzeContactFormMessageOutput = z.infer<typeof AnalyzeContactFormMessageOutputSchema>;

export async function analyzeContactFormMessage(
  input: AnalyzeContactFormMessageInput
): Promise<AnalyzeContactFormMessageOutput> {
  return analyzeContactFormMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeContactFormMessagePrompt',
  input: {schema: AnalyzeContactFormMessageInputSchema},
  output: {schema: AnalyzeContactFormMessageOutputSchema},
  prompt: `You are an AI assistant helping Evermark Construction process contact form messages.

  Your task is to analyze the message and determine whether to request more details from the user or summarize the message.

  If the message is unclear, ambiguous, or lacks sufficient information, set actionNeeded to "requestMoreDetails" and provide specific details to request in the detailsRequested field.

  If the message is clear and provides enough information, set actionNeeded to "summarize" and provide a summary of the message in the summary field, categorizing the information into projectType, budget, timeline, and other.

  Message: {{{message}}}
  `,
});

const analyzeContactFormMessageFlow = ai.defineFlow(
  {
    name: 'analyzeContactFormMessageFlow',
    inputSchema: AnalyzeContactFormMessageInputSchema,
    outputSchema: AnalyzeContactFormMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
