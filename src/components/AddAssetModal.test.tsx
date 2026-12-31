import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AddAssetModal from './AddAssetModal';

const toastError = vi.hoisted(() => vi.fn());

vi.mock('../api/popular', () => ({
  getPopularAssets: vi.fn().mockResolvedValue([{ symbol: 'AAPL', name: 'Apple Inc.', type: 'stock' }]),
}));
vi.mock('../hooks/useStockSearch', () => ({
  useStockSearch: () => ({ results: [], status: 'idle', error: null }),
}));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ token: 'test-token' }) }));
vi.mock('../context/ToastContext', () => ({
  useToast: () => ({ success: vi.fn(), error: toastError, info: vi.fn() }),
}));

describe('AddAssetModal', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('shows the API length error on the row and in a toast when an add is refused (400)', async () => {
    const message = 'name must be at most 200 characters';
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      Response.json({ code: 400, errorMessage: message }, { status: 400 })
    ));
    const onAdded = vi.fn();
    const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <AddAssetModal open onClose={() => {}} onAdded={onAdded} addedSymbols={new Set()} />
      </QueryClientProvider>
    );

    fireEvent.click(await screen.findByRole('button', { name: 'Add AAPL' }));

    expect(await screen.findByText(new RegExp(message))).toBeInTheDocument();
    await waitFor(() => expect(toastError).toHaveBeenCalledWith(message));
    expect(onAdded).not.toHaveBeenCalled();
  });
});
