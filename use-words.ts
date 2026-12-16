import { useQuery } from "@tanstack/react-query";

import { parseWords, type RawWord } from "@/lib/words";

// The word list is a static file fetched by the browser, so it stays out of the server bundle.
export function useWords() {
  return useQuery({
    queryKey: ["words"],
    queryFn: async () => {
      const response = await fetch("/words.json");
      if (!response.ok) throw new Error("Kelime listesi yüklenemedi");
      return parseWords((await response.json()) as RawWord[]);
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
