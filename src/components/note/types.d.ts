import { Note } from "@/lib/types";

// NoteDialog component props
export interface NoteDialogProps {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultValues?: Note;
}

// SummarizeDialog component props
export interface SummarizeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  note: Note;
}
