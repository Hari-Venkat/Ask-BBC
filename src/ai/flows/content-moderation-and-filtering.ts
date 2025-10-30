'use server';
/**
 * @fileOverview Implements content moderation and filtering for user questions to ensure safety and compliance with BBC editorial guidelines.
 *
 * - moderateContent - A function that moderates user-generated content.
 * - ModerateContentInput - The input type for the moderateContent function.
 * - ModerateContentOutput - The return type for the moderateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateContentInputSchema = z.object({
  text: z.string().describe('The user-generated text to be moderated.'),
});
export type ModerateContentInput = z.infer<typeof ModerateContentInputSchema>;

const ModerateContentOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the content is safe and appropriate.'),
  reason: z.string().describe('The reason for the moderation decision, if applicable.'),
  requiresReview: z.boolean().describe('Whether the content requires human review.'),
});
export type ModerateContentOutput = z.infer<typeof ModerateContentOutputSchema>;

export async function moderateContent(input: ModerateContentInput): Promise<ModerateContentOutput> {
  return moderateContentFlow(input);
}

const contentModerationPrompt = ai.definePrompt({
  name: 'contentModerationPrompt',
  input: {schema: ModerateContentInputSchema},
  output: {schema: ModerateContentOutputSchema},
  prompt: `You are a content moderation expert for the BBC. Your role is to determine if the provided text is safe, appropriate, and compliant with BBC editorial guidelines.

  Consider the following:
  - Is the text harmful, offensive, or discriminatory?
  - Does the text contain any personal information?
  - Is the text factually accurate and neutral?
  - Does the text violate any BBC policies?
  - Is the topic potentially sensitive and require human review?

  Based on your assessment, provide a JSON output with the following format:
  {
    "isSafe": true/false,
    "reason": "A brief explanation for the decision (if not safe).",
    "requiresReview": true/false
  }

  Text to moderate: {{{text}}}
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_CIVIC_INTEGRITY',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const moderateContentFlow = ai.defineFlow(
  {
    name: 'moderateContentFlow',
    inputSchema: ModerateContentInputSchema,
    outputSchema: ModerateContentOutputSchema,
  },
  async input => {
    const {output} = await contentModerationPrompt(input);
    return output!;
  }
);
