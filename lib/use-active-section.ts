"use client";

import { useEffect, useRef, useState } from "react";

export function useActiveSection(ids: string[], options?: IntersectionObserverInit) {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  // Hold the latest options without re-subscribing the observer on each render.
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (typeof window === "undefined" || ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
        ...optionsRef.current,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // ids is the only structural dependency; we deliberately read `options`
    // via a ref so callers can pass an inline object without thrashing the observer.
  }, [ids]);

  return active;
}
