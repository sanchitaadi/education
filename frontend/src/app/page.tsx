import { PageShell } from '@/components/ui/MotionKit';
import { HeroConstellationSection } from '@/components/home/HeroConstellationSection';
import { PinnedJourneySection } from '@/components/home/PinnedJourneySection';
import { HomeSections } from '@/components/home/HomeSections';

export default function HomePage() {
  return (
    <PageShell>
      <HeroConstellationSection />
      <PinnedJourneySection />
      <HomeSections />
    </PageShell>
  );
}
