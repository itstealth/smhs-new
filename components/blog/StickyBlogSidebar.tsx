"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function StickyBlogSidebar({ children }: { children: ReactNode }) {
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    // Let the full column scroll into view before pinning its lower edge.
    const updateOffset = () => {
      sidebar.style.setProperty("--sidebar-height", `${sidebar.offsetHeight}px`);
    };

    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      ref={sidebarRef}
      aria-label="Admissions and recommended blogs"
      className="mx-auto flex w-full max-w-sm flex-col gap-4 self-start lg:sticky lg:top-[min(5.5rem,calc(100dvh_-_var(--sidebar-height,0px)_-_1rem))]"
    >
      {children}
    </aside>
  );
}
