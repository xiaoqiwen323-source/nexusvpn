/**
 * 通用 API 请求工具
 * 封装 fetch，自动附加 JWT token 到请求头
 */

const API_BASE = '';

/**
 * 获取存储在 localStorage 中的 JWT token
 */
function getToken(): string | null {
  return localStorage.getItem('nexusvpn_token');
}

/**
 * 存储 JWT token
 */
export function setToken(token: string): void {
  localStorage.setItem('nexusvpn_token', token);
}

/**
 * 清除 JWT token
 */
export function clearToken(): void {
  localStorage.removeItem('nexusvpn_token');
}

/**
 * 检查是否已有 token
 */
export function hasToken(): boolean {
  return !!getToken();
}

interface ApiOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * 统一的 API 请求函数
 * 自动附加 Authorization header，统一处理错误
 * @param endpoint API 路径，例如 "/api/auth/login"
 * @param options 请求配置
 */
export async function apiFetch<T = unknown>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const { method = 'GET', body, headers = {} } = options;

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `请求失败 (${response.status})`);
  }

  return response.json();
}
