import { TaskCreate, TaskSummary, TaskUpdate } from "@/app/types/task";
import { apiDelete, apiGet, apiPost, apiPut } from "./api";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
const BASE = `${API_BASE}/api/tasks`;

export const findAll = () => apiGet<TaskSummary[]>(BASE);

export const findById = (id: number) => apiGet<TaskSummary>(`${BASE}/${id}`);

export const createTask = (payload: TaskCreate) =>
  apiPost<TaskSummary>(BASE, payload);

export const updateTask = (id: number, payload: TaskUpdate) =>
  apiPut<TaskSummary>(`${BASE}/${id}`, payload);

export const deleteTask = async (id: number): Promise<void> => {
  await apiDelete(`${BASE}/${id}`); // 204 No Content想定、戻り値は使わない
};
