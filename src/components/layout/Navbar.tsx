
import Link from "next/link";
import PersianDate from "./PersianDate";
import { Pizza, UserRound } from "lucide-react";

const navItems = [
  { title: "Featured Posts", href: "#featured-posts" },
  { title: "Cigarettes After Sex", href: "#cigarettes-after-sex" },
  { title: "Monthly Best Posts", href: "#monthly-best-posts" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-[var(--color-background)] border-b border-[var(--color-accent)]">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 py-5 flex items-center justify-between gap-4">

        {/* تاریخ - سمت راست */}
        <PersianDate />

        {/* لینک‌ها - وسط */}
        <div className="flex items-center gap-4 sm:gap-10 overflow-x-auto whitespace-nowrap">

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative shrink-0 flex items-center gap-2 text-[11px] sm:text-sm font-medium tracking-wide text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors duration-300"
            >
              <Pizza size={16} strokeWidth={1.5} />
              {item.title}
            </Link>
          ))}

          {/* لینک ورود */}
          <Link
            href="/login"
            className="shrink-0 flex items-center gap-2 text-[11px] sm:text-sm font-medium tracking-wide text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors duration-300"
          >
            <UserRound size={16} strokeWidth={1.5} />
            Login
          </Link>

        </div>

        {/* لوگو - سمت چپ */}
        <Link
          href="/blog"
          className="shrink-0 text-xl sm:text-3xl font-serif font-medium tracking-[0.15em] text-[var(--color-text)]"
        >
          ADAGIO.
        </Link>

      </nav>
    </header>
  );
}
