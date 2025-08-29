// app/tasks/page.tsx
"use client";

import { useEffect, useState } from "react";
import TaskList from "@/app/components/TaskList";
import TaskForm from "@/app/components/TaskForm";
import { findAll, deleteTask, updateTask } from "@/app/lib/api/task";
import type { TaskSummary } from "@/app/types/task";
import { getErrorMessage } from "@/app/lib/api/errors";

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [editing, setEditing] = useState<TaskSummary | null>(null);

  const load = async () => {
    try {
      setErr(null);
      setLoading(true);
      const data = await findAll();
      setTasks(data);
    } catch (err: unknown) {
      setErr(getErrorMessage(err, "取得に失敗しました"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSaved = async () => { await load(); };

  const handleToggle = async (t: TaskSummary) => {
    try {
      await updateTask(t.id, { completed: !t.completed });
      await load();
    } catch (err: unknown) {
      setErr(getErrorMessage(err, "更新に失敗しました"));
    }
  };

  const handleDelete = async (t: TaskSummary) => {
    try {
      await deleteTask(t.id);
      await load();
    } catch (err: unknown) {
      setErr(getErrorMessage(err, "削除に失敗しました"));
    }
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Tasks</h1>

      {/* 新規/編集フォーム */}
      <TaskForm onSaved={handleSaved} editing={editing} onCancelEdit={() => setEditing(null)} />

      {/* 一覧 */}
      {loading && <p>読み込み中...</p>}
      {err && <p className="text-red-600">Error: {err}</p>}
      {!loading && !err && (
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={(t) => setEditing(t)}
        />
      )}
    </main>
  );
}
