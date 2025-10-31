import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Bot, User, AlertTriangle, BookText } from 'lucide-react';

export interface Message {
  id: string;
  sender: 'user' | 'bot' | 'system';
  content: React.ReactNode;
  avatarUrl?: string;
  citations?: { title: string; url: string }[];
}

export function ChatMessage({ sender, content, avatarUrl, citations }: Message) {
  const isBot = sender === 'bot';
  const isSystem = sender === 'system';

  const avatar = (
    <Avatar className="h-8 w-8 border-2 border-white dark:border-zinc-800">
      {avatarUrl && <AvatarImage src={avatarUrl} alt={`${sender} avatar`} />}
      <AvatarFallback>
        {isBot || isSystem ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
      </AvatarFallback>
    </Avatar>
  );

  if (isSystem) {
    return (
      <div className="flex items-center justify-center gap-3 p-4 text-sm text-destructive">
        <AlertTriangle className="h-5 w-5" />
        <span className="max-w-md text-center">{content}</span>
      </div>
    );
  }

  return (
    <div className={cn('flex items-start gap-3', { 'justify-end': !isBot })}>
      {isBot && avatar}
      <div
        className={cn(
          'max-w-sm rounded-lg px-4 py-3 shadow-md md:max-w-md lg:max-w-lg',
          {
            'bg-secondary text-secondary-foreground': isBot,
            'bg-primary text-primary-foreground': !isBot,
          }
        )}
      >
        <div className="prose prose-sm prose-p:leading-relaxed max-w-none whitespace-pre-wrap">{content}</div>
        {citations && citations.length > 0 && (
          <div className="mt-3 border-t border-black/10 pt-3 dark:border-white/10">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <BookText className="h-4 w-4" />
              Sources
            </h4>
            <ul className="space-y-1.5 text-sm">
              {citations.map((citation, index) => (
                <li key={index}>
                  <a
                    href={citation.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('block truncate  underline decoration-black/50 underline-offset-2 transition-colors dark:decoration-white/50',
                      !isBot && 'text-primary-foreground/80 hover:text-primary-foreground hover:decoration-primary-foreground',
                      isBot && 'text-secondary-foreground/80 hover:text-secondary-foreground hover:decoration-secondary-foreground'
                    )}
                  >
                    {citation.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {!isBot && avatar}
    </div>
  );
}
