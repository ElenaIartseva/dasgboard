import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageSwitcher } from './LanguageSwitcher';
import { renderWithProviders } from '@/test/renderWithProviders';

const { replaceMock, prefetchMock } = vi.hoisted(() => ({
  replaceMock: vi.fn(),
  prefetchMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/users',
  useRouter: () => ({ replace: replaceMock, prefetch: prefetchMock }),
}));

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    replaceMock.mockClear();
    prefetchMock.mockClear();
    window.history.replaceState({}, '', '/en/users?q=emma&skip=10');
  });

  it('preserves search params when switching locale', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LanguageSwitcher />);

    await user.click(screen.getByRole('button', { name: 'Russian' }));

    expect(replaceMock).toHaveBeenCalledWith('/ru/users?q=emma&skip=10', { scroll: false });
  });

  it('omits the query string when there are no search params', async () => {
    window.history.replaceState({}, '', '/en/users');
    const user = userEvent.setup();
    renderWithProviders(<LanguageSwitcher />);

    await user.click(screen.getByRole('button', { name: 'Russian' }));

    expect(replaceMock).toHaveBeenCalledWith('/ru/users', { scroll: false });
  });
});
