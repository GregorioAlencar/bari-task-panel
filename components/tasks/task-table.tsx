"use client";

import { Button, Popconfirm, Switch, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { Task, TaskPriority } from "@/lib/types/task";

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleDone: (id: string) => void;
}

const priorityConfig: Record<
  TaskPriority,
  { label: string; colorClassName: string }
> = {
  high: {
    label: "Alta",
    colorClassName: "border-red-500/30 bg-red-500/10 text-red-400",
  },
  medium: {
    label: "Média",
    colorClassName: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  },
  low: {
    label: "Baixa",
    colorClassName: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
};

const formatDate = (dateStr: string | null) => {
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

const isOverdue = (dateStr: string | null, done: boolean) => {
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
  const columns: ColumnsType<Task> = [
    {
      title: "Título",
      dataIndex: "title",
      key: "title",
      render: (_, task) => (
        <div className="max-w-[320px]">
          <p
            className={`text-sm font-medium text-zinc-100 ${
              task.done ? "line-through opacity-70" : ""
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
      ),
    },
    {
      title: "Prioridade",
      dataIndex: "priority",
      key: "priority",
      width: 140,
      render: (priority: TaskPriority) => {
        const config = priorityConfig[priority];

        return (
          <Tag
            variant="filled"
            className={`rounded-full px-3 py-1 text-xs font-medium ${config.colorClassName}`}
          >
            {config.label}
          </Tag>
        );
      },
    },
    {
      title: "Data de entrega",
      dataIndex: "dueDate",
      key: "dueDate",
      width: 180,
      render: (_, task) => {
        const overdue = isOverdue(task.dueDate, task.done);

        return (
          <div className="flex items-center gap-2">
            {task.dueDate && (
              <CalendarOutlined
                className={overdue ? "text-red-400" : "text-zinc-500"}
              />
            )}

            {overdue && <ExclamationCircleOutlined className="text-red-400" />}

            <span
              className={
                overdue
                  ? "text-sm font-medium text-red-400"
                  : "text-sm text-zinc-400"
              }
            >
              {formatDate(task.dueDate)}
            </span>
          </div>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "done",
      key: "done",
      width: 180,
      render: (done: boolean, task) => (
        <div className="flex items-center gap-3">
          <Switch checked={done} onChange={() => onToggleDone(task.id)} />

          <Tag
            variant="filled"
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              done
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-amber-500/10 text-amber-400"
            }`}
          >
            {done ? "Concluída" : "Pendente"}
          </Tag>
        </div>
      ),
    },
    {
      title: "Ações",
      key: "actions",
      align: "right",
      width: 140,
      render: (_, task) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(task)}
          />

          <Popconfirm
            title="Excluir tarefa"
            description={`Tem certeza que deseja excluir a tarefa "${task.title}"?`}
            okText="Excluir"
            cancelText="Cancelar"
            onConfirm={() => onDelete(task.id)}
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-800 p-10 text-center">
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
      <div className="hidden md:block">
        <Table
          rowKey="id"
          columns={columns}
          dataSource={tasks}
          pagination={false}
          className="task-table"
        />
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

                <Tag
                  variant="filled"
                  className={`rounded-full px-3 py-1 text-xs font-medium ${priority.colorClassName}`}
                >
                  {priority.label}
                </Tag>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2 text-xs">
                  <CalendarOutlined
                    className={overdue ? "text-red-400" : "text-zinc-500"}
                  />
                  <span
                    className={
                      overdue ? "font-medium text-red-400" : "text-zinc-400"
                    }
                  >
                    {formatDate(task.dueDate)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={task.done}
                      onChange={() => onToggleDone(task.id)}
                    />

                    <Tag
                      variant="filled"
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        task.done
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {task.done ? "Concluída" : "Pendente"}
                    </Tag>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="text"
                      icon={<EditOutlined />}
                      onClick={() => onEdit(task)}
                    />

                    <Popconfirm
                      title="Excluir tarefa"
                      description={`Tem certeza que deseja excluir a tarefa "${task.title}"?`}
                      okText="Excluir"
                      cancelText="Cancelar"
                      onConfirm={() => onDelete(task.id)}
                    >
                      <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                  </div>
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