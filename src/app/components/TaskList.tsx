// components/TaskList.tsx
"use client";

import type { TaskSummary } from "@/app/types/task";

type Props = {
  tasks: TaskSummary[];
  onToggle?: (task: TaskSummary) => void;
  onDelete?: (task: TaskSummary) => void;
  onEdit?: (task: TaskSummary) => void;
};

export default function TaskList({ tasks, onToggle, onDelete, onEdit }: Props) {
  if (!tasks.length) return <p>データがありません。</p>;

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b">
          <th className="text-left p-2">ID</th>
          <th className="text-left p-2">Name</th>
          <th className="text-left p-2">Completed</th>
          <th className="text-left p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t.id} className="border-b">
            <td className="p-2">{t.id}</td>
            <td className="p-2">{t.name}</td>
            <td className="p-2">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => onToggle?.(t)}
              />
            </td>
            <td className="p-2 space-x-3">
              <button className="underline" onClick={() => onEdit?.(t)}>Edit</button>
              <button className="underline" onClick={() => onDelete?.(t)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
