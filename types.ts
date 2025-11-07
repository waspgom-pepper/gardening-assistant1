export type Role = 'user' | 'model';

export interface ChatMessage {
  role: Role;
  text: string;
}

// New types for Journal
export interface JournalEntry {
  id: string;
  date: string; // ISO string format
  notes: string;
  photo?: string; // base64 encoded image
}

export interface Plant {
  id: string;
  name: string;
  initialPhoto?: string; // base64 encoded image
  entries: JournalEntry[];
}


export type View = 'identifier' | 'chat' | 'journal';
