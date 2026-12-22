import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/MotionKit';
import { KineticSwissDesign } from '@/components/designs/KineticSwissDesign';

export const metadata: Metadata = {
  title: 'Design 04 — Kinetic Swiss Daylight',
  description:
    'Crisp modern Swiss bento-grid design concept with interactive pathway finder for Vision Educational Consultancy (Delhi).',
};

export default function KineticDesignPage() {
  return (
    <PageShell>
      <KineticSwissDesign />
    </PageShell>
  );
}
