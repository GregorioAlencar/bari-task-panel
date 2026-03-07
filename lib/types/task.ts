export type TaskPriority = "low" | "medium" | "high";
export type StatusFilter = "all" | "pending" | "completed";

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate: string | null;
  done: boolean;
};