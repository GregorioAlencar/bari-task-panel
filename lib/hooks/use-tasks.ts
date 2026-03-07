"use client";

import { useEffect, useState } from "react";
import { Task } from "@/lib/types/task";
import { initialTasks } from "@/lib/data/tasks";
import { getStoredTasks, saveTasksToStorage } from "@/lib/data/tasks-storage";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const storedTasks = getStoredTasks();

    if (storedTasks && storedTasks.length > 0) {
      setTasks(storedTasks);
    } else {
      setTasks(initialTasks);
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveTasksToStorage(tasks);
  }, [tasks, isHydrated]);

  return {
    tasks,
    setTasks,
    isHydrated,
  };
}

export default useTasks;