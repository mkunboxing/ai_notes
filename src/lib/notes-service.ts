"use client";

import { createClient } from '@/lib/supabase';
import { Note, NewNote } from '@/lib/types';

export const notesService = {
  async getNotes(userId: string): Promise<Note[]> {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', userId)
      .eq('is_archived', false)
      .order('updated_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching notes:', error);
      throw error;
    }
    
    return data || [];
  },
  
  async createNote(note: NewNote): Promise<Note> {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('notes')
      .insert(note)
      .select('*')
      .single();
    
    if (error) {
      console.error('Error creating note:', error);
      throw error;
    }
    
    return data;
  },
  
  async updateNote(id: string, note: Partial<Note>): Promise<Note> {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('notes')
      .update(note)
      .eq('id', id)
      .select('*')
      .single();
    
    if (error) {
      console.error('Error updating note:', error);
      throw error;
    }
    
    return data;
  },
  
  async deleteNote(id: string): Promise<void> {
    const supabase = createClient();
    
    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  },
  
  async archiveNote(id: string): Promise<Note> {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('notes')
      .update({ is_archived: true })
      .eq('id', id)
      .select('*')
      .single();
    
    if (error) {
      console.error('Error archiving note:', error);
      throw error;
    }
    
    return data;
  },
  
  async getNoteById(id: string): Promise<Note | null> {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') {
        // PGRST116 means no rows returned
        return null;
      }
      console.error('Error fetching note:', error);
      throw error;
    }
    
    return data;
  }
}; 