import { CompanionBots } from '@/components/companion-bots';
import { Header } from '@/components/header';
import { QAndA } from '@/components/q-and-a';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/50 dark:bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Tabs defaultValue="q-and-a" className="max-w-7xl mx-auto">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-4 sm:mb-6">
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
