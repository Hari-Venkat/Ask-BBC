'use server';

/**
 * @fileOverview Implements the EditorEscalationForSensitiveTopics flow.
 *
 * This flow checks if a user query is about a sensitive topic and, if so, escalates
 * it to a human editor while notifying the user in the UI.
 *
 * @exportedFunctions:
 *   - `escalateSensitiveTopic` -  Function to check and escalate sensitive topics.
 * @exportedTypes:
 *   - `EditorEscalationInput` - The input type for the escalateSensitiveTopic function.
 *   - `EditorEscalationOutput` - The return type for the escalateSensitiveTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EditorEscalationInputSchema = z.object({
  query: z.string().describe('The user query to be checked for sensitive topics.'),
});
export type EditorEscalationInput = z.infer<typeof EditorEscalationInputSchema>;

const EditorEscalationOutputSchema = z.object({
  isSensitive: z.boolean().describe('Whether the topic is deemed sensitive.'),
  escalationMessage: z
    .string()
    .describe(
      'A message to display to the user if the topic is sensitive, informing them that the query is being reviewed by a human editor.'
    )
    .optional(),
});
export type EditorEscalationOutput = z.infer<typeof EditorEscalationOutputSchema>;

export async function escalateSensitiveTopic(
  input: EditorEscalationInput
): Promise<EditorEscalationOutput> {
  return editorEscalationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'editorEscalationPrompt',
  input: {schema: EditorEscalationInputSchema},
  output: {schema: EditorEscalationOutputSchema},
  prompt: `You are an AI assistant that determines whether a given user query is about a sensitive topic.

  Consider topics such as politics, religion, health, and any content that might violate BBC editorial guidelines as sensitive.

  Based on the query, determine if it requires escalation to a human editor for review.

  Respond with a JSON object indicating whether the topic is sensitive and, if so, provide a message to display to the user informing them that the query is being reviewed by a human editor.

  User Query: {{{query}}}

  Example Output (if sensitive):
  {
    "isSensitive": true,
    "escalationMessage": "This topic is sensitive and is being reviewed by a human editor. We appreciate your patience."
  }

  Example Output (if not sensitive):
  {
    "isSensitive": false
  }`,
});

const editorEscalationFlow = ai.defineFlow(
  {
    name: 'editorEscalationFlow',
    inputSchema: EditorEscalationInputSchema,
    outputSchema: EditorEscalationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
