"use client";

import { Input, Select, Button } from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { StatusFilter } from "@/lib/types/task";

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
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
        <div className="flex flex-col items-center rounded-xl border border-zinc-700 bg-zinc-600 p-4">
          <p className="text-xs text-zinc-100">Total</p>
          <p className="text-2xl font-bold text-zinc-100">{totalTasks}</p>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-zinc-700 bg-zinc-600 p-4">
          <p className="text-xs text-zinc-100">Pendentes</p>
          <p className="text-2xl font-bold text-yellow-400">{pendingTasks}</p>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-zinc-700 bg-zinc-600 p-4">
          <p className="text-xs text-zinc-100">Concluídas</p>
          <p className="text-2xl font-bold text-emerald-400">
            {completedTasks}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          placeholder="Pesquisar por título..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="task-search-input flex-1"
        />

        <div className="flex gap-3 justify-around">
          <Select
            value={status}
            onChange={(value: StatusFilter) => onStatusChange(value)}
            style={{ width: 160 }}
            className="task-filter-select"
            options={[
              { value: "all", label: "Todas" },
              { value: "pending", label: "Pendentes" },
              { value: "completed", label: "Concluídas" },
            ]}
          />

          <Button type="primary" icon={<PlusOutlined />} onClick={onNewTask}>
            Nova tarefa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;
