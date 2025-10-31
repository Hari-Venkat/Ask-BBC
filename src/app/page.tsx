'use client';
import { useState } from 'react';
import { CompanionBots } from '@/components/companion-bots';
import { Header } from '@/components/header';
import { QAndA } from '@/components/q-and-a';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const [childSafe, setChildSafe] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <Header childSafe={childSafe} onChildSafeChange={setChildSafe} />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <Tabs defaultValue="q-and-a" className="w-full max-w-3xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="q-and-a">Trusted Q&amp;A</TabsTrigger>
            <TabsTrigger value="companion-bots">Companion Bots</TabsTrigger>
          </TabsList>
          <TabsContent value="q-and-a" className="mt-6">
            <QAndA childSafe={childSafe} />
          </TabsContent>
          <TabsContent value="companion-bots" className="mt-6">
            <CompanionBots childSafe={childSafe} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
