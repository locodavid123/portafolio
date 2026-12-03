export function BackgroundPattern() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(14,165,233,0.18),transparent)]" />
      <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[url('/dot-pattern.svg')] opacity-35 mask-[radial-gradient(95%_85%_at_50%_10%,white,transparent)]" />
    </div>
  );
}
