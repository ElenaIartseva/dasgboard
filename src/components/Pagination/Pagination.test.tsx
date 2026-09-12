import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { Pagination } from './Pagination';
import { renderWithProviders } from '@/test/renderWithProviders';

const navigateMock = vi.fn();

vi.mock('@/contexts/NavigationPendingContext', () => ({
  useNavigationPending: () => ({
    isPending: false,
    navigate: navigateMock,
  }),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/users',
  useSearchParams: () => new URLSearchParams('q=john&skip=10'),
}));

describe('Pagination', () => {
  beforeEach(() => {
    navigateMock.mockClear();
  });

  it('returns null when only one page', () => {
    const { container } = renderWithProviders(
      <Pagination total={5} limit={10} currentSkip={0} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders page links when multiple pages exist', () => {
    renderWithProviders(
      <Pagination total={50} limit={10} currentSkip={10} />
    );
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page');
  });

  it('navigates with transition preserving search query', () => {
    renderWithProviders(
      <Pagination total={50} limit={10} currentSkip={10} />
    );

    fireEvent.click(screen.getByRole('link', { name: '3' }));

    expect(navigateMock).toHaveBeenCalledWith('/en/users?q=john&skip=20');
  });

  it('uses onPageChange callback when provided', () => {
    const onPageChange = vi.fn();
    renderWithProviders(
      <Pagination total={50} limit={10} currentSkip={0} onPageChange={onPageChange} />
    );

    fireEvent.click(screen.getByRole('link', { name: '2' }));

    expect(onPageChange).toHaveBeenCalledWith(10);
    expect(navigateMock).not.toHaveBeenCalled();
  });
});
