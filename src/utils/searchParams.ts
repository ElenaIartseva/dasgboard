export function parseSkipParam(value: string): number {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
}

export function alignSkip(skip: number, limit: number): number {
  if (limit <= 0) return 0;
  return Math.floor(skip / limit) * limit;
}

export function clampSkip(skip: number, limit: number, total: number): number {
  if (total <= 0 || limit <= 0) return 0;
  const maxSkip = Math.floor((total - 1) / limit) * limit;
  return Math.min(skip, maxSkip);
}
