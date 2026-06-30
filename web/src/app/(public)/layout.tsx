// Public routes layout — no auth required
// Wrap with a simple full-page container; add shared nav/footer here if needed.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
