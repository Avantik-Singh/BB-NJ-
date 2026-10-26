"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";

export const RESULTS_PATH = "/results";

export function useGoToResults() {
  const router = useRouter();
  const pathname = usePathname();

  return useCallback(() => {
    const elem = document.getElementById("search-results-section");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
      return;
    }
    router.push(RESULTS_PATH);
  }, [pathname, router]);
}
