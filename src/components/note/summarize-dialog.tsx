"use client";

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Note } from "@/lib/types";
import { Loader2, Sparkles } from "lucide-react";

interface SummarizeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  note: Note;
}

export function SummarizeDialog({
  open,
  onOpenChange,
  note,
}: SummarizeDialogProps) {
  const [summary, setSummary] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const hasFetchedRef = useRef(false);
  
  // Force summarization to start when dialog opens
  useEffect(() => {
    if (open && !hasFetchedRef.current) {
      // Mark as fetched to prevent multiple requests
      hasFetchedRef.current = true;
      
      // Reset state
      setSummary("");
      setError(null);
      setIsLoading(true);
      
      // Directly call the summarize function
      const doSummarize = async () => {
        try {
          // Call the API route
          const result = await fetch('/api/summarize', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content: note.content }),
          });
          
          const data = await result.json();
          
          if (data.error) {
            setError(data.error);
          } else {
            console.log('Summary received:', data.summary);
            setSummary(data.summary);
          }
        } catch (err) {
          console.error('Error during summarization:', err);
          setError(`Failed to summarize: ${err instanceof Error ? err.message : 'Unknown error'}`);
        } finally {
          setIsLoading(false);
        }
      };
      
      doSummarize();
    }
    
    // Reset when closed
    if (!open) {
      hasFetchedRef.current = false;
    }
  }, [open, note.content]);

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleRetry = () => {
    hasFetchedRef.current = false;
    onOpenChange(false);
    setTimeout(() => onOpenChange(true), 100);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-primary" />
            AI Summary
          </DialogTitle>
          <DialogDescription>
            {note.title}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-center text-muted-foreground">
                Generating summary with Groq LLM...
                <br />
                <span className="text-sm">This may take a few moments</span>
              </p>
            </div>
          )}
          
          {error && !isLoading && (
            <div className="text-red-500 p-6 bg-red-50 rounded-md border border-red-200">
              <h3 className="font-medium mb-2">Error</h3>
              <p>{error}</p>
            </div>
          )}
          
          {summary && !isLoading && (
            <div className="p-6 bg-primary/5 rounded-md border border-primary/10">
              <p className="whitespace-pre-wrap leading-relaxed">{summary}</p>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          {!isLoading && error && (
            <Button 
              variant="outline" 
              onClick={handleRetry}
            >
              Try Again
            </Button>
          )}
          <Button onClick={handleClose} disabled={isLoading}>
            {summary ? 'Close' : 'Cancel'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 