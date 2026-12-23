
export default function Footer() {
  return (
    <footer className="w-full bg-[#29251F] text-[#F1EDE5]">
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">
        <p className="text-xl font-serif tracking-[0.2em]">
          ADAGIO.
        </p>

        <p className="mt-3 text-sm text-[#C8BBA8]">
          A journal of music, fashion and culture.
        </p>

        <div className="mt-8 border-t border-[#5C5145] pt-5">
          <p className="text-xs text-[#A99A86]">
            © {new Date().getFullYear()} Adagio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
