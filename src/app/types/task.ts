// types/task.ts
export type TaskSummary = {
  id: number;
  name: string;
  completed: boolean;
};

// 作成リクエスト
export type TaskCreate = {
  name: string;
  completed?: boolean; // サーバでデフォルトfalseなら任意に
};

// 更新リクエスト（部分更新）
export type TaskUpdate = Partial<Omit<TaskSummary, "id">>;
