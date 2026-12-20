import { About } from '@/components/sections/About';
import { Cases } from '@/components/sections/Cases';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';

export default function Home() {
  return (
    <>
      {/* Перший екран; шапка з layout стоїть над ним. */}
      <div className="flex min-h-first-screen flex-col">
        <Hero />
      </div>
      <About />
      <Services />
      <Cases />
      <Contact />
    </>
  );
}
