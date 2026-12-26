
import Link from "next/link";

const navItems = [
  { title: "Featured Posts", href: "#featured-posts" },
  { title: "Cigarettes After Sex", href: "#cigarettes-after-sex" },
  { title: "Monthly Best Posts", href: "#monthly-best-posts" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-[var(--color-background)] border-b border-[var(--color-accent)]">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 py-5 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          href="/blog"
          className="shrink-0 text-xl sm:text-3xl font-serif font-medium tracking-[0.15em] text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors duration-300"
        >
          ADAGIO.
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 sm:gap-10 overflow-x-auto whitespace-nowrap">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative shrink-0 text-[11px] sm:text-sm font-medium tracking-wide text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-px after:bg-[var(--color-primary)] after:bottom-[-6px] after:right-0 hover:after:w-full after:transition-all after:duration-300"
            >
              {item.title}
            </Link>
          ))}
        </div>

      </nav>
    </header>
  );
}
