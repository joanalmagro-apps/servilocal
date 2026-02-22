import '@testing-library/jest-dom';
import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Common Mocks
vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
        i18n: { changeLanguage: () => Promise.resolve() }
    }),
    initReactI18next: { type: '3rdParty', init: vi.fn() }
}));

vi.mock('lucide-react', () => ({
    Search: () => 'SearchIcon',
    MapPin: () => 'MapPinIcon',
    Star: () => 'StarIcon',
    CheckCircle: () => 'CheckCircleIcon',
    Filter: () => 'FilterIcon',
    X: () => 'XIcon'
}));

vi.mock('firebase/functions', () => ({
    getFunctions: vi.fn().mockReturnValue({}),
    httpsCallable: vi.fn().mockReturnValue(vi.fn())
}));

// Mock Firebase dependency inside services
vi.mock('@/services/firebase', () => ({
    db: {},
    app: {}
}));

// Mock Firebase Firestore globally
vi.mock('firebase/firestore', () => {
    class MockTimestamp {
        static fromDate = (_d: Date) => new MockTimestamp();
        toDate = () => new Date('2024-01-01T00:00:00Z');
    }
    return {
        collection: vi.fn(() => ({ id: 'mock-collection' })),
        doc: vi.fn(() => ({ id: 'mock-doc' })),
        getDocs: vi.fn(),
        getDoc: vi.fn(),
        addDoc: vi.fn(),
        updateDoc: vi.fn(),
        deleteDoc: vi.fn(),
        setDoc: vi.fn(),
        query: vi.fn(),
        where: vi.fn(),
        orderBy: vi.fn(),
        limit: vi.fn(),
        serverTimestamp: vi.fn(),
        increment: vi.fn(),
        onSnapshot: vi.fn(),
        Timestamp: MockTimestamp
    };
});

// Runs a cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
    cleanup();
});
