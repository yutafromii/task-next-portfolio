// components/TaskForm.tsx
"use client";

import { useEffect, useState } from "react";
import { createTask, updateTask } from "@/app/lib/api/task";
import type { TaskCreate, TaskSummary } from "@/app/types/task";
import { getErrorMessage } from "@/app/lib/api/errors";

type Props = {
  onSaved: (saved: TaskSummary) => void;
  editing?: TaskSummary | null;  // 指定時は編集モード
  onCancelEdit?: () => void;
};

export default function TaskForm({ onSaved, editing, onCancelEdit }: Props) {
  const [name, setName] = useState(editing?.name ?? "");
  const [completed, setCompleted] = useState(editing?.completed ?? false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setName(editing?.name ?? "");
    setCompleted(editing?.completed ?? false);
  }, [editing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErr("nameは必須です");
      return;
    }
    try {
      setLoading(true);
      setErr(null);
      if (editing) {
        const saved = await updateTask(editing.id, { name, completed });
        onSaved(saved);
        onCancelEdit?.();
      } else {
        const payload: TaskCreate = { name, completed };
        const saved = await createTask(payload);
        onSaved(saved);
      }
      setName("");
      setCompleted(false);
    } catch (err: unknown) {
      setErr(getErrorMessage(err, "保存に失敗しました"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        className="border px-2 py-1"
        placeholder="Task name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label className="flex items-center gap-1">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
        completed
      </label>
      <button type="submit" className="border px-3 py-1" disabled={loading}>
        {loading ? "Saving..." : editing ? "Update" : "Add"}
      </button>
      {editing && onCancelEdit && (
        <button type="button" className="border px-3 py-1" onClick={onCancelEdit}>
          Cancel
        </button>
      )}
      {err && <span className="text-red-600">{err}</span>}
    </form>
  );
}
