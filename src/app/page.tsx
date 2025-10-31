import { CompanionBots } from '@/components/companion-bots';
import { Header } from '@/components/header';
import { QAndA } from '@/components/q-and-a';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/50">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <Tabs defaultValue="q-and-a" className="max-w-7xl mx-auto">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-6 bg-background">
              <TabsTrigger value="q-and-a">Trusted Q&amp;A</TabsTrigger>
              <TabsTrigger value="companion-bots">Companion Bots</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="q-and-a">
            <div className="max-w-3xl mx-auto">
              <QAndA />
            </div>
          </TabsContent>
          <TabsContent value="companion-bots">
            <div className="max-w-3xl mx-auto">
              <CompanionBots />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
