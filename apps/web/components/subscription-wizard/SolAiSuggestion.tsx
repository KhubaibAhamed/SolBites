export default function SolAiSuggestion({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-card border border-primary/15 bg-primary/5 p-5">
      <div className="shrink-0 w-10 h-10 rounded-full bg-ink flex items-center justify-center text-mustard">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2z" />
        </svg>
      </div>
      <div>
        <p className="font-dmsans font-bold text-sm text-primary mb-1">Sol AI Suggestion</p>
        <p className="text-sm text-ink/80 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
