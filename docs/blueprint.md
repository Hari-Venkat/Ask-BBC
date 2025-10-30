# **App Name**: BBC ChatWise

## Core Features:

- Neutral Q&A: Answer user questions using summaries from verified BBC sources, with citations and links.  Applies RAG (Retrieval-Augmented Generation) for sourcing and LLM to generate summaries.
- Companion Bots: Optional playful chats with character-based bots related to BBC shows.
- BBC-sourced Grounding: Use Retrieval-Augmented Generation (RAG) with BBC content to ensure neutral, sourced, factual info.
- Content Moderation: Filters inappropriate input, escalates sensitive topics to human review; ensures all responses are safe and BBC-sourced.
- User Tracking: Tracks what each user has already asked, to prevent serving of repeated answers.
- Age Filters: Protects the content that users access to match the appropriate content for minors
- Editor Escalation: Uses the LLM as a tool to assess when topics are too sensitive to produce autonomously, and requests a human editor to take over the response. An alert is added to the UI to notify users in sensitive situations.

## Style Guidelines:

- Primary color: A calm, trustworthy blue (#5DADE2) evoking a sense of authority and neutrality.
- Background color: Very light, desaturated blue (#EBF4FA) provides a clean, uncluttered feel.
- Accent color: A contrasting, but still harmonious purple (#A382CC) to highlight interactive elements and chatbot bubbles.
- Body and headline font: 'Inter', a neutral sans-serif, provides clarity for long blocks of text and diverse viewers.
- Simple, consistent icons for navigation and actions within the Q&A and bot interfaces.
- Clean and responsive layout with a focus on readability. Clear distinction between Q&A and companion bot sections.
- Subtle animations to enhance the conversational flow and indicate loading or processing.