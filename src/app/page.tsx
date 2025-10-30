import { CompanionBots } from '@/components/companion-bots';
import { Header } from '@/components/header';
import { QAndA } from '@/components/q-and-a';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2 items-start">
          <QAndA />
          <CompanionBots />
        </div>
      </main>
    </div>
  );
}
