"use client";

import { useEffect, useState } from "react";
import { Task, TaskPriority } from "@/lib/types/task";

interface TaskModalFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  editingTask: Task | null;
}

const TaskModalForm = ({
  open,
  onClose,
  onSave,
  editingTask,
}: TaskModalFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [titleError, setTitleError] = useState("");

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
    setTitleError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = () => {
    if (title.trim().length < 3) {
      setTitleError("O título deve ter pelo menos 3 caracteres.");
      return;
    }

    const task: Task = {
      id: editingTask?.id || crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || null,
      done: editingTask?.done ?? false,
    };

    onSave(task);
    resetForm();
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate || "");
      setTitleError("");
      return;
    }

    resetForm();
  }, [editingTask, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
        <div className="border-b border-zinc-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-zinc-100">
            {editingTask ? "Editar tarefa" : "Nova tarefa"}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {editingTask
              ? "Atualize as informações da tarefa."
              : "Preencha os dados para criar uma nova tarefa."}
          </p>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Título *
            </label>
            <input
              id="title"
              type="text"
              placeholder="Digite o título da tarefa..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim().length >= 3) {
                  setTitleError("");
                }
              }}
              className={`w-full rounded-xl border bg-zinc-600 px-3 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 ${
                titleError
                  ? "border-red-500"
                  : "border-zinc-800 focus:border-zinc-700"
              }`}
            />
            {titleError && (
              <p className="mt-1 text-xs text-red-400">{titleError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Descrição
            </label>
            <textarea
              id="description"
              placeholder="Descreva os detalhes da tarefa..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-600 px-3 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-700"
            />
          </div>

          <div>
            <label
              htmlFor="priority"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Prioridade *
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-600 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-zinc-700"
            >
              <option value="low">Baixa</option>
              <option value="medium">Média</option>
              <option value="high">Alta</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="dueDate"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Data de entrega
            </label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-600 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-zinc-700"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-zinc-200 px-6 py-4">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-900"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModalForm;