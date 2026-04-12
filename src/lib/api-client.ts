import { env } from './env';

const BASE_URL = env.VITE_API_URL.replace(/\/+$/, '');
const DEFAULT_TIMEOUT_MS = 15_000;
const API_TOKEN = env.VITE_API_TOKEN;
const DEFAULT_HEADERS: HeadersInit = { 'Content-Type': 'application/json' };

export class ApiError extends Error {
  public status: number;
  public message: string;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.message = message;
    this.name = 'ApiError';
  }
}

interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
}

function mergeHeaders(headers?: HeadersInit): Headers {
  const mergedHeaders = new Headers(DEFAULT_HEADERS);
  if (API_TOKEN) {
    mergedHeaders.set('Authorization', `Bearer ${API_TOKEN}`);
  }
  const runtimeHeaders = new Headers(headers);
  runtimeHeaders.forEach((value: string, key: string) => mergedHeaders.set(key, value));
  return mergedHeaders;
}

function getSerializedBody(body: unknown): BodyInit | undefined {
  if (body === undefined) {
    return undefined;
  }
  if (body instanceof FormData || body instanceof URLSearchParams || body instanceof Blob || body instanceof ArrayBuffer || typeof body === 'string') {
    return body;
  }
  return JSON.stringify(body);
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

function parseErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === 'string' && data.trim()) {
    return data;
  }
  if (data && typeof data === 'object') {
    const maybeData = data as Record<string, unknown>;
    const message = maybeData.message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
    const error = maybeData.error;
    if (typeof error === 'string' && error.trim()) {
      return error;
    }
  }
  return fallback;
}

async function request<T>(path: string, init: ApiRequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  const signal = init.signal ?? controller.signal;
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      signal,
      headers: mergeHeaders(init.headers),
      body: getSerializedBody(init.body),
    });
    const parsedData = await parseResponse(response);
    if (!response.ok) {
      throw new ApiError(response.status, parseErrorMessage(parsedData, response.statusText));
    }
    return parsedData as T;
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError(0, 'Request timeout');
    }
    if (error instanceof Error) {
      throw new ApiError(0, error.message);
    }
    throw new ApiError(0, 'Unknown network error');
  } finally {
    clearTimeout(timeoutId);
  }
}

export const apiGet = <T>(path: string): Promise<T> => request<T>(path);
export const apiPost = <T>(path: string, body: unknown): Promise<T> => request<T>(path, { method: 'POST', body });
export const apiPatch = <T>(path: string, body: unknown): Promise<T> => request<T>(path, { method: 'PATCH', body });
export const apiDelete = <T>(path: string): Promise<T> => request<T>(path, { method: 'DELETE' });
