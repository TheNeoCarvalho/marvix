"use client";

import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const scrollToTarget = (href: string, delay = 0) => {
      const element = document.querySelector(href);
      if (!element) return;

      const headerOffset = 90; // header height + breathing room
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // update URL hash without jump
      history.pushState(null, "", href);
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const element = document.querySelector(href);
      if (!element) return;

      e.preventDefault();

      const isMobileMenu = anchor.closest("[data-mobile-menu]") !== null;

      if (isMobileMenu) {
        // wait for mobile menu close transition (300ms)
        setTimeout(() => scrollToTarget(href), 320);
      } else {
        scrollToTarget(href);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
