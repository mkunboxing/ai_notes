"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notesService } from "@/lib/notes-service";
import { Note, NewNote } from "@/lib/types";
import { useAuth } from "@/lib/auth-context";

export function useNotes() {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    queryKey: ["notes", userId],
    queryFn: () => (userId ? notesService.getNotes(userId) : Promise.resolve([])),
    enabled: !!userId,
  });
}

export function useNote(noteId: string) {
  return useQuery({
    queryKey: ["notes", noteId],
    queryFn: () => notesService.getNoteById(noteId),
    enabled: !!noteId,
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (data: Omit<NewNote, "user_id">) => {
      if (!user?.id) throw new Error("User not authenticated");
      
      return notesService.createNote({
        ...data,
        user_id: user.id,
        is_archived: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", user?.id] });
    },
  });
}

export function useUpdateNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, note }: { id: string; note: Partial<Note> }) => {
      return notesService.updateNote(id, note);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["notes", data.user_id] });
      queryClient.invalidateQueries({ queryKey: ["notes", data.id] });
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (id: string) => notesService.deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", user?.id] });
    },
  });
}

export function useArchiveNote() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (id: string) => notesService.archiveNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", user?.id] });
    },
  });
} 