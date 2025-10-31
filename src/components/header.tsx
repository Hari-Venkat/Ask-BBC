"use client";

import { MessageSquareText } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <MessageSquareText className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
          <h1 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">BBC ChatWise</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Switch id="age-filter" />
          <Label htmlFor="age-filter" className="text-xs sm:text-sm font-medium cursor-pointer">
            Child-Safe
          </Label>
        </div>
      </div>
    </header>
  );
}
