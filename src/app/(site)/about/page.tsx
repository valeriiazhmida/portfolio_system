import { AboutCta } from '@/components/sections/AboutCta';
import { AboutExperience } from '@/components/sections/AboutExperience';
import { AboutFacts } from '@/components/sections/AboutFacts';
import { AboutIntro } from '@/components/sections/AboutIntro';

/* Опис сторінки: docs/about.md. */
export default function AboutPage() {
  return (
    <>
      {/* Від `lg` перший екран, як на головній. Нижче вступ коротший за екран,
          тому без мінімальної висоти, щоб під ним не було порожнечі. */}
      <div className="flex flex-col lg:min-h-first-screen">
        <AboutIntro />
      </div>
      <AboutExperience />
      <AboutFacts />
      <AboutCta />
    </>
  );
}
