"use client";

import { Task } from "@/lib/types/task";

const TASKS_STORAGE_KEY = "tasks";

const getStoredTasks = (): Task[] | null => {
  if (typeof window === "undefined") return null;

  const storedValue = localStorage.getItem(TASKS_STORAGE_KEY);

  if (!storedValue) return null;

  try {
    return JSON.parse(storedValue) as Task[];
  } catch {
    return null;
  }
};

const saveTasksToStorage = (tasks: Task[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
};

export { getStoredTasks, saveTasksToStorage };
