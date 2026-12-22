import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/MotionKit';
import { HeritageScholarDesign } from '@/components/designs/HeritageScholarDesign';

export const metadata: Metadata = {
  title: 'Design 03 — Emerald & Brass Scholar',
  description:
    'Classic Oxbridge-inspired deep emerald and antique brass design concept for Vision Educational Consultancy (Delhi).',
};

export default function HeritageDesignPage() {
  return (
    <PageShell>
      <HeritageScholarDesign />
    </PageShell>
  );
}
