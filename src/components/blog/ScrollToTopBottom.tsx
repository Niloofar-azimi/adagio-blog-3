
"use client";

import { useEffect, useState } from "react";

export default function ScrollToTopBottom() {
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition =
        window.innerHeight + window.scrollY;

      const pageHeight =
        document.documentElement.scrollHeight;

      setIsAtBottom(
        scrollPosition >= pageHeight - 100
      );
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: isAtBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleClick}
      aria-label={isAtBottom ? "رفتن به بالای صفحه" : "رفتن به انتهای صفحه"}
      className="
        fixed left-6 bottom-8 z-50
        flex h-12 w-12 items-center justify-center
        rounded-full
        bg-[#29251F] text-white
        text-2xl shadow-lg
        transition-all duration-300
        hover:bg-[#5B5145]
        hover:scale-110
      "
    >
      {isAtBottom ? "↑" : "↓"}
    </button>
  );
}
