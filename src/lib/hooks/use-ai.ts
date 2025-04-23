"use client";

import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/lib/ai-service";

export function useSummarizeNote() {
  return useMutation({
    mutationFn: (content: string) => aiService.summarizeNote(content),
  });
} 