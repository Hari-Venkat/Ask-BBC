"use client";

import { MessageSquareText } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <MessageSquareText className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold text-foreground tracking-tight">BBC ChatWise</h1>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Switch id="age-filter" />
          <Label htmlFor="age-filter" className="text-sm font-medium cursor-pointer">
            Child-Safe Content
          </Label>
        </div>
      </div>
    </header>
  );
}
