import { Background, Header, Hero, CardGrid, About, Contact, Footer } from '@/components';
import { cards, stats, contactButtons } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <CardGrid cards={cards} />
        <About stats={stats} />
        <Contact buttons={contactButtons} />
      </main>
      <Footer />
    </>
  );
}
