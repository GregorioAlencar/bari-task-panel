"use client";

import { StatusFilter, Task } from "@/lib/types/task";
import AppLayout from "@/components/layout/app-layout";
import TaskFilters from "@/components/tasks/task-filters";
import TaskModalForm from "@/components/tasks/task-modal-form";
import TaskTable from "@/components/tasks/task-table";
import { useTasks } from "@/lib/hooks/use-tasks";
import { useState } from "react";

const TasksPage = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { tasks, setTasks } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      status === "all" ||
      (status === "pending" && !task.done) ||
      (status === "completed" && task.done);

    return matchesSearch && matchesStatus;
  });

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((task) => !task.done).length;
  const completedTasks = tasks.filter((task) => task.done).length;

  const handleNewTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (task: Task) => {
    setTasks((prevTasks) => {
      const taskExists = prevTasks.some((item) => item.id === task.id);

      if (taskExists) {
        return prevTasks.map((item) => (item.id === task.id ? task : item));
      }

      return [task, ...prevTasks];
    });
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleToggleTaskStatus = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    );
  };

  return (
    <>
      <AppLayout>
        <TaskFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          onNewTask={handleNewTask}
          totalTasks={totalTasks}
          pendingTasks={pendingTasks}
          completedTasks={completedTasks}
        />

        <TaskModalForm
          open={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          editingTask={editingTask}
        />

        <TaskTable
          tasks={filteredTasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onToggleDone={handleToggleTaskStatus}
        />
      </AppLayout>
    </>
  );
};

export default TasksPage;
