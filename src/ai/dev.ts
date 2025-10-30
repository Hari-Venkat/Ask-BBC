import { config } from 'dotenv';
config();

import '@/ai/flows/content-moderation-and-filtering.ts';
import '@/ai/flows/editor-escalation-for-sensitive-topics.ts';
import '@/ai/flows/companion-bot-chat.ts';
import '@/ai/flows/neutral-qa-with-citations.ts';