import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Home' };

export default function LandingPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
        {/* TODO: replace with project name */}
        PWA Boilerplate
      </h1>
      <p className="mt-4 max-w-sm text-gray-500 dark:text-gray-400 md:max-w-lg">
        {/* TODO: replace with your tagline */}
        Replace this hero copy with your value proposition.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/signup"
          className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white dark:bg-white dark:text-gray-900"
        >
          Get started
        </Link>
        <Link
          href="/login"
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold dark:border-gray-700"
        >
          Sign in
        </Link>
      </div>
    </main>
  );
}
