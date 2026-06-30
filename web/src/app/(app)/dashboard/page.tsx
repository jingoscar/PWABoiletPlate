import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Dashboard' };

/**
 * Dashboard — first page users see after login.
 * Replace the placeholder content with your core feature UI.
 */
export default function DashboardPage() {
  return (
    <div className="px-4 py-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        {/* TODO: replace with real content */}
        Your content goes here.
      </p>
    </div>
  );
}
