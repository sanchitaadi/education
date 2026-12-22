import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/MotionKit';
import { SandstoneAtelierDesign } from '@/components/designs/SandstoneAtelierDesign';

export const metadata: Metadata = {
  title: 'Design 02 — Sandstone Editorial Atelier',
  description:
    'Sunlit ivory and terracotta magazine-editorial design concept for Vision Educational Consultancy (Delhi).',
};

export default function SandstoneDesignPage() {
  return (
    <PageShell>
      <SandstoneAtelierDesign />
    </PageShell>
  );
}
