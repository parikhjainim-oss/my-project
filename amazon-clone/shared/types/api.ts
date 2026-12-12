export type ApiError = { error: string; details?: unknown }
export type Paginated<T> = { items: T[]; total: number; page: number; pageCount: number }
