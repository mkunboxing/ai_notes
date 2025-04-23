export type Note = {
  id: string;
  title: string;
  content: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  is_archived: boolean;
  tags?: string[];
};

export type NewNote = Omit<Note, 'id' | 'created_at' | 'updated_at'>;

export type Tables = {
  notes: {
    Row: Note;
    Insert: Omit<Note, 'id' | 'created_at' | 'updated_at'>;
    Update: Partial<Omit<Note, 'id' | 'created_at'>>;
  };
}; 