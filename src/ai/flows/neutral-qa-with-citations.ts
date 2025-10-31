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
  citations: z
    .array(
      z.object({
        title: z.string().describe('The title of the BBC article.'),
        url: z.string().url().describe('The URL of the BBC article.'),
      })
    )
    .describe('Citations for the answer, including the title and URL of each BBC article.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

// Mock Search Tool
const searchBbcArchives = ai.defineTool(
  {
    name: 'searchBbcArchives',
    description: 'Searches BBC archives for articles relevant to a given query.',
    inputSchema: z.object({
      query: z.string().describe('The search query.'),
    }),
    outputSchema: z.object({
      articles: z.array(
        z.object({
          title: z.string(),
          url: z.string().url(),
          snippet: z.string(),
        })
      ),
    }),
  },
  async ({query}) => {
    console.log(`Searching BBC Archives for: ${query}`);
    // In a real application, this would call a search API.
    // For now, we return mock data based on the query.
    if (query.toLowerCase().includes('israel')) {
      return {
        articles: [
          {
            title: 'Israel-Gaza war: What is the two-state solution?',
            url: 'https://www.bbc.com/news/world-middle-east-29054483',
            snippet:
              'The two-state solution to the Israeli-Palestinian conflict envisages an independent State of Palestine alongside the State of Israel, west of the Jordan River. The boundary between the two states is still subject to dispute and negotiation...',
          },
          {
            title: 'What are the roots of the Israel-Palestine conflict?',
            url: 'https://www.bbc.com/news/world-middle-east-67025035',
            snippet: 'The conflict is one of the world\'s most enduring, with the seizure of Palestinian land and the plight of refugees at its heart. It has its roots in the late 19th and early 20th centuries, with the rise of national movements, including Zionism and Arab nationalism.',
          },
        ],
      };
    }
    return { articles: [] };
  }
);


const prompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  tools: [searchBbcArchives],
  prompt: `You are a neutral, impartial journalist for the BBC. Your task is to answer a user's question based *only* on the provided BBC article snippets.

  1.  First, you MUST use the \`searchBbcArchives\` tool to find relevant articles based on the user's question.
  2.  If the search tool returns relevant articles, synthesize a comprehensive, neutral answer to the user's question using only the information from the article snippets.
  3.  You MUST cite the articles you used by including them in the 'citations' output field.
  4.  Do not use any information outside of the provided article snippets. Do not make assumptions or add your own opinions.
  5.  If the search tool returns no relevant articles, or if the articles do not contain enough information to answer the question, state that you could not find enough information in the BBC archives to provide an answer.
  
  {{#if childSafe}}
  The answer must be suitable for a young child, using simple language and avoiding complex or sensitive details.
  {{/if}}
  
  Question: {{{question}}}
  `,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    
    if (!output) {
      return {
        answer: "I couldn't find enough information in the BBC archives to answer that question.",
        citations: [],
      };
    }
    
    return output;
  }
);
