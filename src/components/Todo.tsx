/** Information encore inconnue : bien visible pour ne pas être oubliée. */
export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-lg border-2 border-dashed border-ink bg-yellow-200 px-2 py-0.5 text-sm font-semibold text-ink">
      {children}
    </span>
  );
}
