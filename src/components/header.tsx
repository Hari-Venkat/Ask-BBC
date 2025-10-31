"use client";

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-primary text-primary-foreground">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">BBC ChatWise</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Switch id="age-filter" className="data-[state=checked]:bg-white data-[state=unchecked]:bg-slate-700" />
          <Label htmlFor="age-filter" className="text-xs sm:text-sm font-medium cursor-pointer">
            Child-Safe
          </Label>
        </div>
      </div>
    </header>
  );
}
