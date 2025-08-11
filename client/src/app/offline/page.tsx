import type { Metadata } from 'next';
import OfflinePageClient from './OfflinePageClient';

export const metadata: Metadata = {
  title: 'Offline',
  description: 'You are currently offline.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function OfflinePage() {
  return <OfflinePageClient />;
}
