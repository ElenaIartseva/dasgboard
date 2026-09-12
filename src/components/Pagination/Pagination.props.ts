export interface PaginationProps {
  total: number;
  limit: number;
  currentSkip: number;
  onPageChange?: (skip: number) => void;
}
