/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export type User = { id: string; name: string; email: string };
export type AuthResponse = { ok: boolean; token: string; user: User };
export type Report = {
  _id: string;
  title?: string;
  fileUrl: string;
  fileType: 'pdf' | 'image' | 'other';
  aiSummary?: { english?: string; romanUrdu?: string };
  createdAt: string;
};
export type Vital = {
  _id: string;
  type: 'bp' | 'sugar' | 'weight' | 'spo2' | 'pulse' | 'temp';
  systolic?: number;
  diastolic?: number;
  value?: number;
  unit?: string;
  recordedAt?: string;
  createdAt: string;
};

type ApiResult<T> = { ok: boolean } & T;

const TOKEN_KEY = 'hm_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

async function apiFetch<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  }
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'omit',
  });
  if (!res.ok) {
    let msg = 'Request failed';
    try {
      const data = await res.json();
      msg = data.error || JSON.stringify(data);
    } catch {}
    throw new Error(msg);
  }
  return res.json();
}

export async function register(name: string, email: string, password: string) {
  const data = await apiFetch<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  setToken(data.token);
  return data;
}

export async function login(email: string, password: string) {
  const data = await apiFetch<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data;
}

export async function me() {
  return apiFetch<ApiResult<{ user: User }>>('/api/auth/me');
}

export async function listReports() {
  return apiFetch<ApiResult<{ reports: Report[] }>>('/api/reports');
}

export async function getReport(id: string) {
  return apiFetch<ApiResult<{ report: Report }>>(`/api/reports/${id}`);
}

export async function uploadReport(file: File, title?: string) {
  const form = new FormData();
  form.append('file', file);
  if (title) form.append('title', title);
  return apiFetch<ApiResult<{ report: Report }>>('/api/reports/upload', {
    method: 'POST',
    body: form,
  });
}

export async function listVitals() {
  return apiFetch<ApiResult<{ vitals: Vital[] }>>('/api/vitals');
}

export async function addVital(payload: Partial<Vital> & { type: Vital['type'] }) {
  return apiFetch<ApiResult<{ vital: Vital }>>('/api/vitals', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
