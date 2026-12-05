import { About } from '@/components/sections/About';
import { Cases } from '@/components/sections/Cases';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';

export default function Home() {
  return (
    /* Бічні поля зовні, щоб ширина контенту дорівнювала max-w-page. */
    <div className="px-4 pb-8 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-section">
        <main className="flex flex-col gap-section">
          {/* Шапка й перший екран разом займають висоту вікна. */}
          <div className="flex min-h-svh flex-col pt-8">
            <Header />
            <Hero />
          </div>
          <About />
          <Services />
          <Cases />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
