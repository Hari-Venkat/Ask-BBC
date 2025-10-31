
import { CompanionBots } from '@/components/companion-bots';
import { Header } from '@/components/header';
import { QAndA } from '@/components/q-and-a';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div id="q-and-a" className="tab-content max-w-3xl mx-auto">
          <QAndA />
        </div>
        <div id="companion-bots" className="tab-content hidden max-w-3xl mx-auto">
          <CompanionBots />
        </div>
      </main>
    </div>
  );
}
