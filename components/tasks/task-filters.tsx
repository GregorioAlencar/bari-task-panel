import { StatusFilter } from "@/lib/types/task";
import { Search, Filter, Plus } from "lucide-react";

interface TaskFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  onNewTask: () => void;
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
}

const TaskFilters = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  onNewTask,
  totalTasks,
  pendingTasks,
  completedTasks,
}: TaskFiltersProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-xs font-medium text-zinc-400">Total</p>
          <p className="text-2xl font-bold text-zinc-100">{totalTasks}</p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-xs font-medium text-zinc-400">Pendentes</p>
          <p className="text-2xl font-bold text-amber-400">{pendingTasks}</p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-xs font-medium text-zinc-400">Concluídas</p>
          <p className="text-2xl font-bold text-emerald-400">
            {completedTasks}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Pesquisar por título..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="Título w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-700"
          />
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
              className="h-full min-w-40 rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-8 text-sm text-zinc-100 outline-none focus:border-zinc-700"
            >
              <option value="all">Todas</option>
              <option value="pending">Pendentes</option>
              <option value="completed">Concluídas</option>
            </select>
          </div>

          <button
            onClick={onNewTask}
            className="inline-flex items-center rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200"
          >
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Nova Tarefa</span>
            <span className="sm:hidden">Nova</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskFilters;