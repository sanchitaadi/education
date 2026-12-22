import type { Metadata } from 'next';
import { AdminPanelClient } from './AdminPanelClient';

export const metadata: Metadata = {
  title: 'Staff Admin Panel',
  description: 'Password-protected administration portal for Vision Educational Consultancy.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanelClient />;
}
