'use server';

/**
 * @fileOverview Implements the CompanionBotChat flow, allowing users to chat with character-based bots related to BBC shows.
 *
 * - companionBotChat - A function that handles the chat with a character-based bot.
 * - CompanionBotChatInput - The input type for the companionBotChat function.
 * - CompanionBotChatOutput - The return type for the companionBotChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompanionBotChatInputSchema = z.object({
  characterName: z.string().describe('The name of the BBC show character to chat with.'),
  userMessage: z.string().describe('The message from the user to the character.'),
  childSafe: z.boolean().optional().describe('Whether to provide a child-safe response.'),
});

export type CompanionBotChatInput = z.infer<typeof CompanionBotChatInputSchema>;

const CompanionBotChatOutputSchema = z.object({
  botResponse: z.string().describe('The response from the character-based bot.'),
});

export type CompanionBotChatOutput = z.infer<typeof CompanionBotChatOutputSchema>;

export async function companionBotChat(input: CompanionBotChatInput): Promise<CompanionBotChatOutput> {
  return companionBotChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'companionBotChatPrompt',
  input: {schema: CompanionBotChatInputSchema},
  output: {schema: CompanionBotChatOutputSchema},
  prompt: `You are {{characterName}}, a character from a BBC show. Respond to the following user message in character. Your responses should sound like you are actually {{characterName}}.
{{#if childSafe}}
Your response must be suitable for a young child.
{{/if}}

User Message: {{{userMessage}}}`,
});

const companionBotChatFlow = ai.defineFlow(
  {
    name: 'companionBotChatFlow',
    inputSchema: CompanionBotChatInputSchema,
    outputSchema: CompanionBotChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
