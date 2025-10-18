export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  parentId: string | null;
  isFolder: boolean;
  updatedAt: Date;
  createdAt: Date;
  tasks?: Task[];
}

export interface NoteTreeItem extends Note {
  children?: NoteTreeItem[];
}
