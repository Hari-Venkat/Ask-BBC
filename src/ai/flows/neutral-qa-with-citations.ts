'use server';

/**
 * @fileOverview A neutral question answering AI agent that provides summaries sourced from BBC articles with citations.
 *
 * - answerQuestion - A function that answers a user's question using BBC articles.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The question to answer.'),
  childSafe: z.boolean().optional().describe('Whether to provide a child-safe answer.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the question, sourced from BBC articles.'),
  citations: z.array(
    z.object({
      title: z.string().describe('The title of the BBC article.'),
      url: z.string().url().describe('The URL of the BBC article.'),
    })
  ).describe('Citations for the answer, including the title and URL of each BBC article.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  prompt: `Answer the following question using only information from BBC articles. Include citations and links to the original articles.
{{#if childSafe}}
The answer must be suitable for a young child, using simple language and avoiding complex or sensitive details.
{{/if}}

Question: {{{question}}}

Answer:`,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
