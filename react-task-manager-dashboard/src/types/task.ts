export type ColumnId = 'todo' | 'inProgress' | 'done';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: ColumnId;
  priority: Priority;
  createdAt: number; // timestamp (Date.now())
}

export interface TaskState {
    tasks: Task[];
}

// Column metadata for UI (labels)
export const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: "todo", title: "Todo" },
  { id: "inProgress", title: "In Progress" },
  { id: "done", title: "Done" },
];