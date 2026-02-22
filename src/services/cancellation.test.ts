import { describe, it, expect, vi, beforeEach } from 'vitest';
import { cancelBooking } from './api';
import { updateDoc, getDoc } from 'firebase/firestore';

// We rely on src/test/setup.ts for basic Firebase mocks
// But we need to define the return values for our specific tests

describe('Cancellation Logic', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should grant full refund when cancelled within free window', async () => {
        const mockBookingData = {
            id: 'b1',
            totalAmount: 100,
            date: '2099-01-01', // Way in the future
            time: '12:00',
            cancellationPolicy: {
                freeCancelHours: 24,
                penaltyPercent: 50
            }
        };

        (getDoc as any).mockResolvedValue({
            exists: () => true,
            id: 'b1',
            data: () => mockBookingData
        });

        await cancelBooking('b1', 'Changed my mind');

        expect(updateDoc).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            status: 'cancelled',
            refundAmount: 100,
            refundStatus: 'processing'
        }));
    });

    it('should apply penalty when cancelled outside free window', async () => {
        const now = new Date();
        const tomorrow = new Date(now.getTime() + 2 * 60 * 60 * 1000); // Only 2 hours from now
        const dateStr = tomorrow.toISOString().split('T')[0];
        const timeStr = tomorrow.toISOString().split('T')[1].substring(0, 5);

        const mockBookingData = {
            id: 'b2',
            totalAmount: 200,
            date: dateStr,
            time: timeStr,
            cancellationPolicy: {
                freeCancelHours: 24, // Outside the 24h window
                penaltyPercent: 25
            }
        };

        (getDoc as any).mockResolvedValue({
            exists: () => true,
            id: 'b2',
            data: () => mockBookingData
        });

        await cancelBooking('b2', 'Late cancellation');

        // Penalty is 25% of 200 = 50. Refund = 200 - 50 = 150.
        expect(updateDoc).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            status: 'cancelled',
            refundAmount: 150,
            refundStatus: 'processing'
        }));
    });
});
