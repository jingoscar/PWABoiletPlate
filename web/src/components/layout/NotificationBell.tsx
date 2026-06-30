'use client';

import { Bell } from 'lucide-react';

/**
 * Notification bell — stub.
 * Wire up to your notifications table / realtime subscription when ready.
 * Replace `unreadCount` with data from useNotifications() hook.
 */
export function NotificationBell() {
  // TODO: replace with real unread count from your notifications hook
  const unreadCount = 0;

  return (
    <button
      type="button"
      aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
    >
      <Bell size={22} />

      {unreadCount > 0 && (
        <span
          aria-hidden
          className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white"
        >
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </button>
  );
}
