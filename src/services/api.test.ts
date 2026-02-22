import { describe, it, expect, vi, beforeEach } from 'vitest';
import { toDate, mapDoc, getProviders } from './api';
import { getDocs, Timestamp } from 'firebase/firestore';

describe('API Helpers', () => {
    describe('toDate', () => {
        it('should handle null/undefined', () => {
            const result = toDate(null);
            expect(typeof result).toBe('string');
            expect(new Date(result).getTime()).toBeGreaterThan(0);
        });

        it('should handle Firestore Timestamp', () => {
            const ts = new Timestamp();
            const result = toDate(ts);
            expect(result).toMatch(/^2024-01-01T00:00:00(\.000)?Z$/);
        });

        it('should handle objects with toDate method', () => {
            const mockTs = { toDate: () => new Date('2024-02-01T00:00:00Z') };
            const result = toDate(mockTs);
            expect(result).toMatch(/^2024-02-01T00:00:00(\.000)?Z$/);
        });

        it('should return string as is if already a string', () => {
            const iso = '2024-03-01T00:00:00Z';
            const result = toDate(iso);
            expect(result).toBe(iso);
        });
    });

    describe('mapDoc', () => {
        it('should map Firestore document data correctly', () => {
            const mockSnap = {
                id: 'test-id',
                data: () => ({
                    businessName: 'Test Business',
                    createdAt: '2024-01-01T00:00:00Z'
                })
            };
            const result = mapDoc<any>(mockSnap);
            expect(result.id).toBe('test-id');
            expect(result.businessName).toBe('Test Business');
            expect(result.createdAt).toBe('2024-01-01T00:00:00Z');
        });
    });
});

describe('getProviders', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should filter providers by category and search text', async () => {
        const mockProviders = [
            {
                uid: '1',
                businessName: 'Carpintería Juan',
                description: 'Muebles a medida',
                category: 'reformas',
                location: { city: 'Madrid' }
            },
            {
                uid: '2',
                businessName: 'Electricidad Paco',
                description: 'Reparaciones eléctricas',
                category: 'electricidad',
                location: { city: 'Barcelona' }
            }
        ];

        (getDocs as any).mockResolvedValue({
            docs: mockProviders.map(p => ({
                id: p.uid,
                data: () => p
            }))
        });

        const results = await getProviders({ search: 'juan' });
        expect(results).toHaveLength(1);
        expect(results[0].businessName).toBe('Carpintería Juan');
    });

    it('should handle incomplete provider data without crashing', async () => {
        const mockProviders = [
            {
                uid: '3',
                category: 'peluqueria'
            }
        ];

        (getDocs as any).mockResolvedValue({
            docs: mockProviders.map(p => ({
                id: p.uid,
                data: () => p
            }))
        });

        const results = await getProviders({ search: 'test' });
        expect(results).toHaveLength(0);
    });
});
