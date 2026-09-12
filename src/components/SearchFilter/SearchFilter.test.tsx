import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchFilter } from './SearchFilter';
import { renderWithProviders } from '@/test/renderWithProviders';

const showToastMock = vi.fn();

vi.mock('@/public/icons/search.svg', () => ({
  default: () => null,
}));

vi.mock('@/hooks/useToast', () => ({
  useToast: () => ({ showToast: showToastMock }),
}));

describe('SearchFilter', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    showToastMock.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders search input with placeholder', () => {
    renderWithProviders(<SearchFilter onSearch={vi.fn()} />);
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('shows toast when submitting query shorter than 2 characters', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderWithProviders(<SearchFilter onSearch={vi.fn()} />);

    await user.type(screen.getByRole('searchbox'), 'a');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(showToastMock).toHaveBeenCalledWith(
      'Search query must be at least 2 characters',
      'error'
    );
  });

  it('calls onSearch after debounce when query has 2+ characters', () => {
    const onSearch = vi.fn();
    renderWithProviders(<SearchFilter onSearch={onSearch} initialQuery="" />);

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'jo' } });

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(onSearch).toHaveBeenCalledWith('jo');
  });

  it('does not call onSearch for single character via debounce', () => {
    const onSearch = vi.fn();
    renderWithProviders(<SearchFilter onSearch={onSearch} initialQuery="" />);

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'j' } });

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(onSearch).not.toHaveBeenCalled();
  });
});
