
export default function Footer() {
  return (
    <footer className="w-full bg-[var(--color-surface-dark)] text-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">
        <p className="text-xl font-serif tracking-[0.2em]">
          ADAGIO.
        </p>

        <p className="mt-3 text-sm text-[var(--color-secondary)]">
          A journal of music, fashion and culture.
        </p>

        <div className="mt-8 border-t border-[var(--color-primary)] pt-5">
          <p className="text-xs text-[var(--color-accent)]">
           © 2026 Adagio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
