export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--paper)] px-6 text-center">
      <div className="glass-panel rounded-[20px] px-8 py-7">
        <div className="mx-auto mb-4 h-10 w-10 rounded-full border border-[color:var(--season-primary)] border-t-transparent motion-safe:animate-spin" />
        <p className="latin-label text-xs uppercase text-[color:var(--season-primary)]">
          Loading
        </p>
        <p className="mt-2 text-lg text-[color:var(--season-ink)]">节序展开中</p>
      </div>
    </div>
  );
}
