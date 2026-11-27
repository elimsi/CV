export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11.5px] font-medium tracking-tight border-2 border-ink px-2.5 py-0.5 bg-bg text-ink shadow-[1px_1px_0_var(--ink)]">
      {children}
    </span>
  );
}
