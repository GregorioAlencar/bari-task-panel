"use client";

import { AlertTriangle, Calendar, Pencil, Trash2 } from "lucide-react";
import { Task, TaskPriority } from "@/lib/types/task";

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleDone: (id: string) => void;
}

const priorityConfig: Record<
  TaskPriority,
  { label: string; className: string }
> = {
  high: {
    label: "Alta",
    className: "border-red-500/30 bg-red-500/10 text-red-400",
  },
  medium: {
    label: "Média",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  },
  low: {
    label: "Baixa",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
};

const formatDate = (dateStr: string | null): string => {
  if (!dateStr) return "—";

  try {
    const date = new Date(`${dateStr}T00:00:00`);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return "—";
  }
};

const isOverdue = (dateStr: string | null, done: boolean): boolean => {
  if (!dateStr || done) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(`${dateStr}T00:00:00`);
  return dueDate < today;
};

const TaskTable = ({
  tasks,
  onEdit,
  onDelete,
  onToggleDone,
}: TaskTableProps) => {
  const handleDelete = (taskId: string, taskTitle: string) => {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir a tarefa "${taskTitle}"?`,
    );

    if (confirmed) {
      onDelete(taskId);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-10 text-center">
        <h3 className="text-lg font-semibold text-zinc-100">
          Nenhuma tarefa encontrada
        </h3>
        <p className="mt-2 text-sm text-zinc-400">
          Crie uma nova tarefa para começar a organizar seu trabalho.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-190">
            <thead className="bg-zinc-950/60">
              <tr className="border-b border-zinc-800">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Título
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Prioridade
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Data de entrega
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Ações
                </th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => {
                const priority = priorityConfig[task.priority];
                const overdue = isOverdue(task.dueDate, task.done);

                return (
                  <tr
                    key={task.id}
                    className={`border-b border-zinc-800/80 transition hover:bg-zinc-800/40 ${
                      task.done ? "opacity-70" : ""
                    }`}
                  >
                    <td className="px-4 py-4 align-top">
                      <div className="max-w-[320px]">
                        <p
                          className={`text-sm font-medium text-zinc-100 ${
                            task.done ? "line-through" : ""
                          }`}
                        >
                          {task.title}
                        </p>

                        {task.description && (
                          <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-4 align-top">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${priority.className}`}
                      >
                        {priority.label}
                      </span>
                    </td>

                    <td className="px-4 py-4 align-top">
                      <div className="flex items-center gap-2 text-sm">
                        {overdue && (
                          <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
                        )}
                        <span
                          className={
                            overdue
                              ? "font-medium text-red-400"
                              : "text-zinc-400"
                          }
                        >
                          {formatDate(task.dueDate)}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-top">
                      <div className="flex items-center gap-3">
                        <label className="inline-flex cursor-pointer items-center">
                          <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => onToggleDone(task.id)}
                            className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-zinc-100"
                          />
                        </label>

                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
                            task.done
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                              : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          }`}
                        >
                          {task.done ? "Concluída" : "Pendente"}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-top">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(task)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
                          aria-label={`Editar tarefa ${task.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(task.id, task.title)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                          aria-label={`Excluir tarefa ${task.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {tasks.map((task) => {
          const priority = priorityConfig[task.priority];
          const overdue = isOverdue(task.dueDate, task.done);

          return (
            <div
              key={task.id}
              className={`rounded-2xl border border-zinc-800 bg-zinc-900 p-4 ${
                task.done ? "opacity-70" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium text-zinc-100 ${
                      task.done ? "line-through" : ""
                    }`}
                  >
                    {task.title}
                  </p>

                  {task.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                      {task.description}
                    </p>
                  )}
                </div>

                <span
                  className={`inline-flex shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${priority.className}`}
                >
                  {priority.label}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                    <span
                      className={
                        overdue ? "font-medium text-red-400" : "text-zinc-400"
                      }
                    >
                      {formatDate(task.dueDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => onToggleDone(task.id)}
                      className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-zinc-100"
                    />
                    <span
                      className={`inline-flex rounded-full border px-2 py-1 text-[11px] font-medium ${
                        task.done
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {task.done ? "Concluída" : "Pendente"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(task)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
                    aria-label={`Editar tarefa ${task.title}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(task.id, task.title)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    aria-label={`Excluir tarefa ${task.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default TaskTable;