"use client";

import { useEffect } from "react";
import { Button, DatePicker, Form, Input, Modal, Select } from "antd";
import dayjs from "dayjs";
import { Task, TaskPriority } from "@/lib/types/task";

const { TextArea } = Input;

interface TaskModalFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  editingTask: Task | null;
}

interface TaskFormValues {
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate?: dayjs.Dayjs | null;
}

const TaskModalForm = ({
  open,
  onClose,
  onSave,
  editingTask,
}: TaskModalFormProps) => {
  const [form] = Form.useForm<TaskFormValues>();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  const handleFinish = (values: TaskFormValues) => {
    const task: Task = {
      id: editingTask?.id || crypto.randomUUID(),
      title: values.title.trim(),
      description: values.description?.trim() || undefined,
      priority: values.priority,
      dueDate: values.dueDate ? values.dueDate.format("YYYY-MM-DD") : null,
      done: editingTask?.done ?? false,
    };

    onSave(task);
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    if (editingTask) {
      form.setFieldsValue({
        title: editingTask.title,
        description: editingTask.description || "",
        priority: editingTask.priority,
        dueDate: editingTask.dueDate ? dayjs(editingTask.dueDate) : null,
      });

      return;
    }

    form.setFieldsValue({
      title: "",
      description: "",
      priority: "medium",
      dueDate: null,
    });
  }, [editingTask, open, form]);

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      title={editingTask ? "Editar tarefa" : "Nova tarefa"}
      destroyOnHidden
    >
      <p className="mb-5 text-sm text-zinc-200">
        {editingTask
          ? "Atualize as informações da tarefa."
          : "Preencha os dados para criar uma nova tarefa."}
      </p>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          title: "",
          description: "",
          priority: "medium",
          dueDate: null,
        }}
      >
        <Form.Item
          label="Título"
          name="title"
          rules={[
            { required: true, message: "Informe o título da tarefa." },
            {
              validator: (_, value: string) => {
                if (!value || value.trim().length >= 3) {
                  return Promise.resolve();
                }

                return Promise.reject(
                  new Error("O título deve ter pelo menos 3 caracteres."),
                );
              },
            },
          ]}
        >
          <Input placeholder="Digite o título da tarefa..." />
        </Form.Item>

        <Form.Item label="Descrição" name="description">
          <TextArea placeholder="Descreva os detalhes da tarefa..." rows={4} />
        </Form.Item>

        <Form.Item
          label="Prioridade"
          name="priority"
          rules={[{ required: true, message: "Selecione a prioridade." }]}
        >
          <Select
            options={[
              { value: "low", label: "Baixa" },
              { value: "medium", label: "Média" },
              { value: "high", label: "Alta" },
            ]}
          />
        </Form.Item>

        <Form.Item label="Data de entrega" name="dueDate">
          <DatePicker
            format="DD/MM/YYYY"
            className="w-full"
            placeholder="Selecione uma data"
          />
        </Form.Item>

        <div className="flex justify-end gap-3 pt-2">
          <Button onClick={handleClose}>Cancelar</Button>
          <Button type="primary" htmlType="submit">
            Salvar
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default TaskModalForm;
