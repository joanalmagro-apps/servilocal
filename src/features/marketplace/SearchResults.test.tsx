import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import SearchResults from './SearchResults';
import { MemoryRouter } from 'react-router-dom';
import * as api from '@/services/api';

vi.mock('@/services/api', () => ({
    getProviders: vi.fn(),
    getCategories: vi.fn().mockResolvedValue([])
}));

describe('SearchResults Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render loading state initially', () => {
        (api.getProviders as any).mockReturnValue(new Promise(() => { })); // Never resolves
        render(
            <MemoryRouter>
                <SearchResults />
            </MemoryRouter>
        );
        expect(screen.getByText('common.loading')).toBeInTheDocument();
    });

    it('should handle incomplete provider data without crashing', async () => {
        const mockProviders = [
            {
                uid: '1',
                businessName: '',
                slug: 'test-pro',
                location: {},
                categoryType: null
            }
        ];

        (api.getProviders as any).mockResolvedValue(mockProviders);

        render(
            <MemoryRouter>
                <SearchResults />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText('common.loading')).not.toBeInTheDocument();
        });

        expect(screen.getByText(/Sin nombre/)).toBeInTheDocument();
        expect(screen.getByText(/Ubicación no especificada/)).toBeInTheDocument();
    });

    it('should show "no professionals found" when results are empty', async () => {
        (api.getProviders as any).mockResolvedValue([]);

        render(
            <MemoryRouter>
                <SearchResults />
            </MemoryRouter>
        );

        await waitFor(() => {
            // Match with regex to be flexible with translations or prefixing
            expect(screen.getByText(/0 (marketplace.professionals_found|profesionales encontrados)/)).toBeInTheDocument();
        });
    });
});
