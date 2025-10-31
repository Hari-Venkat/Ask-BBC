'use server';

import { answerQuestion } from '@/ai/flows/neutral-qa-with-citations';
import { moderateContent } from '@/ai/flows/content-moderation-and-filtering';
import { companionBotChat } from '@/ai/flows/companion-bot-chat';

export type QuestionResult = {
  type: 'success';
  answer: string;
  citations: { title: string; url: string }[];
} | {
  type: 'error';
  message: string;
};

export async function handleQuestion(question: string, childSafe: boolean): Promise<QuestionResult> {
  try {
    const moderation = await moderateContent({ text: question });
    if (!moderation.isSafe) {
      return { type: 'error', message: moderation.reason || 'Your question could not be processed due to content policies. Please rephrase and try again.' };
    }

    // If the topic requires review and child-safe mode is ON, we should block it.
    // If child-safe mode is OFF, we should proceed to get a regular answer.
    if (moderation.requiresReview && childSafe) {
        return { type: 'error', message: "This topic is sensitive and I cannot provide an answer at this time while in Child-Safe mode." };
    }

    const qaResult = await answerQuestion({ question, childSafe });
    
    // Simulate a slightly longer response time for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!qaResult.answer) {
      return { type: 'error', message: "I couldn't find a clear answer for that. Please try rephrasing your question." };
    }

    return { type: 'success', answer: qaResult.answer, citations: qaResult.citations || [] };

  } catch (error) {
    console.error('Error in handleQuestion:', error);
    return { type: 'error', message: 'An unexpected error occurred while processing your question. Please try again later.' };
  }
}

export type ChatResult = {
  type: 'success';
  response: string;
} | {
  type: 'error';
  message: string;
};

export async function handleCompanionChat(characterName: string, userMessage: string, childSafe: boolean): Promise<ChatResult> {
  try {
    const moderation = await moderateContent({ text: userMessage });
    if (!moderation.isSafe) {
      return { type: 'error', message: moderation.reason || 'Your message could not be processed due to content policies.' };
    }
    
    // If the message is sensitive, only block it if child-safe mode is ON.
    if (moderation.requiresReview && childSafe) {
        return { type: 'error', message: "This topic is too sensitive for our companion bot to discuss in Child-Safe mode." };
    }

    const botResult = await companionBotChat({ characterName, userMessage, childSafe });
    
    // Simulate a slightly longer response time
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!botResult.botResponse) {
      return { type: 'error', message: "I'm not sure how to respond to that. Try asking something else." };
    }

    return { type: 'success', response: botResult.botResponse };
  } catch (error) {
    console.error('Error in handleCompanionChat:', error);
    return { type: 'error', message: 'An unexpected error occurred. Please try again.' };
  }
}
