'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LoaderCircle, Send } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChatMessage, type Message } from './chat-message';
import { handleCompanionChat } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const characters = [
  { id: 'sherlock', name: 'Sherlock Holmes', avatarId: 'sherlock-avatar' },
  { id: 'tardis', name: 'The TARDIS', avatarId: 'tardis-avatar' },
];

interface CompanionBotsProps {
  childSafe: boolean;
}

export function CompanionBots({ childSafe }: CompanionBotsProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const [selectedCharId, setSelectedCharId] = useState<string>(characters[0].id);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedCharacter = characters.find(c => c.id === selectedCharId)!;
  const characterAvatar = PlaceHolderImages.find(img => img.id === selectedCharacter.avatarId)?.imageUrl || '';

  useEffect(() => {
    setMessages([
      {
        id: `initial-${selectedCharId}`,
        sender: 'bot',
        content: `You are now chatting with ${selectedCharacter.name}. What would you like to say?`,
        avatarUrl: characterAvatar
      }
    ]);
  }, [selectedCharId, selectedCharacter.name, characterAvatar]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  const handleCharacterChange = (charId: string) => {
    if (isPending) return;
    setSelectedCharId(charId);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = { id: crypto.randomUUID(), sender: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    const characterName = selectedCharacter.name;
    setInput('');
    
    startTransition(async () => {
      const result = await handleCompanionChat(characterName, currentInput, childSafe);
      
      let botMessage: Message;
      if (result.type === 'success') {
        botMessage = {
          id: crypto.randomUUID(),
          sender: 'bot',
          content: result.response,
          avatarUrl: characterAvatar
        };
      } else {
        botMessage = {
          id: crypto.randomUUID(),
          sender: 'system',
          content: result.message
        };
      }
      setMessages(prev => [...prev, botMessage]);
    });
  };

  return (
    <Card className="flex flex-col h-[80vh] md:h-[70vh] max-h-[800px] md:max-h-[700px] border-0 shadow-none">
      <CardHeader className="p-0 sm:p-0 mb-4">
        <CardTitle className="hidden">Companion Bots</CardTitle>
        <CardDescription className="hidden">Chat with characters from your favorite BBC shows.</CardDescription>
        <div className="pt-2">
          <Select value={selectedCharId} onValueChange={handleCharacterChange} disabled={isPending}>
            <SelectTrigger className="w-full sm:w-[240px]">
              <SelectValue placeholder="Select a character" />
            </SelectTrigger>
            <SelectContent>
              {characters.map(char => (
                <SelectItem key={char.id} value={char.id}>{char.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0 sm:p-0">
        <ScrollArea className="h-full pr-4 -mr-4">
          <div className="space-y-6 pr-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} {...msg} />
            ))}
            {isPending && (
              <ChatMessage id="loading" sender="bot" avatarUrl={characterAvatar} content={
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
            placeholder={`Message ${selectedCharacter.name}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isPending}
            autoComplete="off"
          />
          <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
            <Send />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
