'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LoaderCircle, Send } from 'lucide-react';
import { ChatMessage, type Message } from './chat-message';
import { handleQuestion } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const bbcBotAvatar = PlaceHolderImages.find(img => img.id === 'bbc-logo')?.imageUrl || '';

interface QAndAProps {
  childSafe: boolean;
}

export function QAndA({ childSafe }: QAndAProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      sender: 'bot',
      content: 'Welcome to the BBC\'s Trusted Q&A. Ask me anything about news and current events, and I\'ll provide a neutral, sourced explanation.',
      avatarUrl: bbcBotAvatar
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: crypto.randomUUID(), sender: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const result = await handleQuestion(currentInput, childSafe);
    
    let botMessage: Message;
    if (result.type === 'success') {
      botMessage = {
        id: crypto.randomUUID(),
        sender: 'bot',
        content: result.answer,
        citations: result.citations,
        avatarUrl: bbcBotAvatar
      };
    } else {
      botMessage = {
        id: crypto.randomUUID(),
        sender: 'system',
        content: result.message
      };
    }
    
    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <Card className="flex flex-col h-[80vh] md:h-[70vh] max-h-[800px] md:max-h-[700px] border-0 shadow-none">
      <CardHeader className="p-0 sm:p-0 mb-4">
        <CardTitle className="hidden">Trusted Q&amp;A</CardTitle>
        <CardDescription className="hidden">Get neutral, sourced answers to your questions.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0 sm:p-0">
        <ScrollArea className="h-full pr-4 -mr-4">
          <div className="space-y-6 pr-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} {...msg} />
            ))}
            {isLoading && (
              <ChatMessage id="loading" sender="bot" avatarUrl={bbcBotAvatar} content={
                <div className="flex items-center justify-center p-2">
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                </div>
              } />
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-0 sm:p-0 pt-4">
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
          <Input
            type="text"
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            autoComplete="off"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
