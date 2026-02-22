import type { Thread, Message } from "../types";
import {
    collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, setDoc,
    query, where, orderBy, limit, serverTimestamp, Timestamp,
    onSnapshot, increment
} from 'firebase/firestore';
import { db, app } from './firebase';
import type {
    Booking, RFQ, Quote, Service, Review, Category, Provider,
    PaymentStatus, BookingStatus, Product, Order, OrderStatus
} from '@/types';

// ============================================
// Helpers
// ============================================
export const toDate = (ts: any): string => {
    if (!ts) return new Date().toISOString();
    if (ts instanceof Timestamp) return ts.toDate().toISOString();
    if (ts.toDate) return ts.toDate().toISOString();
    return ts;
};

export const mapDoc = <T>(snap: any): T => {
    const data = snap.data();
    return { ...data, id: snap.id, createdAt: toDate(data.createdAt) } as T;
};

// ============================================
// Categories
// ============================================
export const getCategories = async (): Promise<Category[]> => {
    const snap = await getDocs(collection(db, 'categories'));
    return snap.docs.map(d => mapDoc<Category>(d));
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
    const q = query(collection(db, 'categories'), where('slug', '==', slug), limit(1));
    const snap = await getDocs(q);
    return snap.empty ? undefined : mapDoc<Category>(snap.docs[0]);
};

// ============================================
// ============================================
// Providers
// ============================================

export const createProvider = async (uid: string, data: Partial<Provider>): Promise<void> => {
    const providerRef = doc(db, 'providers', uid);
    const slug = data.businessName?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') || uid;

    const newProvider: Partial<Provider> = {
        ...data,
        uid,
        slug,
        rating: 0,
        reviewCount: 0,
        verified: false,
        verificationBadges: [],
        gallery: data.gallery || [],
        settings: data.settings || {
            cancellationPolicy: { freeCancelHours: 24, penaltyPercent: 50, description: 'Cancelación gratuita hasta 24h antes.' },
            depositPercent: 0,
            advanceBookingDays: 30,
            autoAcceptBookings: false
        },
        schedule: data.schedule || {
            'Lun': { open: '09:00', close: '18:00', closed: false },
            'Mar': { open: '09:00', close: '18:00', closed: false },
            'Mié': { open: '09:00', close: '18:00', closed: false },
            'Jue': { open: '09:00', close: '18:00', closed: false },
            'Vie': { open: '09:00', close: '18:00', closed: false },
            'Sáb': { open: '', close: '', closed: true },
            'Dom': { open: '', close: '', closed: true }
        },
        createdAt: new Date().toISOString()
    };

    await setDoc(providerRef, newProvider);
};

export const getProviders = async (filters?: { category?: string; city?: string; verified?: boolean; search?: string }): Promise<Provider[]> => {
    try {
        const constraints: any[] = [];

        if (filters?.category) {
            constraints.push(where('category', '==', filters.category));
        }
        if (filters?.verified) {
            constraints.push(where('verified', '==', true));
        }

        const q = query(collection(db, 'providers'), ...constraints);

        const snap = await getDocs(q);
        let results = snap.docs.map(d => mapDoc<Provider>(d));

        // Client-side filters for text search and city (Firestore can't do full-text)
        if (filters?.city) {
            results = results.filter(p => (p.location?.city || '').toLowerCase().includes(filters.city!.toLowerCase()));
        }
        if (filters?.search) {
            const s = filters.search.toLowerCase();
            results = results.filter(p =>
                (p.businessName || '').toLowerCase().includes(s) ||
                (p.description || '').toLowerCase().includes(s) ||
                (p.category || '').toLowerCase().includes(s)
            );
        }

        return results;
    } catch (error) {
        console.error('getProviders error:', error);
        return [];
    }
};

export const getProviderBySlug = async (slug: string): Promise<Provider | undefined> => {
    const q = query(collection(db, 'providers'), where('slug', '==', slug), limit(1));
    const snap = await getDocs(q);
    return snap.empty ? undefined : mapDoc<Provider>(snap.docs[0]);
};

export const getProviderById = async (id: string): Promise<Provider | undefined> => {
    const snap = await getDoc(doc(db, 'providers', id));
    return snap.exists() ? mapDoc<Provider>(snap) : undefined;
};

// ============================================
// Services
// ============================================
export const getServicesByProvider = async (providerId: string): Promise<Service[]> => {
    const q = query(
        collection(db, 'services'),
        where('providerId', '==', providerId),
        where('active', '==', true),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Service>(d));
};

export const getServiceById = async (id: string): Promise<Service | undefined> => {
    const snap = await getDoc(doc(db, 'services', id));
    return snap.exists() ? mapDoc<Service>(snap) : undefined;
};

// ============================================
// Bookings
// ============================================
export const getBookingsByCustomer = async (customerId: string): Promise<Booking[]> => {
    const q = query(
        collection(db, 'bookings'),
        where('customerId', '==', customerId),
        orderBy('createdAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Booking>(d));
};

export const getBookingsByProvider = async (providerId: string): Promise<Booking[]> => {
    const q = query(
        collection(db, 'bookings'),
        where('providerId', '==', providerId),
        orderBy('createdAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Booking>(d));
};

export const createBooking = async (data: Partial<Booking>): Promise<Booking> => {
    const docRef = await addDoc(collection(db, 'bookings'), {
        ...data,
        status: 'confirmed',
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<Booking>(snap);
};

export const getBookingById = async (id: string): Promise<Booking | undefined> => {
    const snap = await getDoc(doc(db, 'bookings', id));
    return snap.exists() ? mapDoc<Booking>(snap) : undefined;
};

export const cancelBooking = async (bookingId: string, reason: string): Promise<void> => {
    const booking = await getBookingById(bookingId);
    if (!booking) throw new Error('Booking not found');

    const now = new Date();
    const bookingDate = new Date(`${booking.date}T${booking.time}`);
    const diffHours = (bookingDate.getTime() - now.getTime()) / (1000 * 60 * 60);

    let refundAmount = 0;
    let refundStatus: PaymentStatus | undefined = undefined;

    const { freeCancelHours, penaltyPercent } = booking.cancellationPolicy;

    if (diffHours >= freeCancelHours) {
        // Free cancellation - Full refund of what was paid (simplified logic for MVP)
        refundAmount = booking.totalAmount;
        refundStatus = 'processing';
    } else {
        // Penalty applies
        const penalty = (booking.totalAmount * (penaltyPercent || 0)) / 100;
        refundAmount = Math.max(0, booking.totalAmount - penalty);
        refundStatus = refundAmount > 0 ? 'processing' : undefined;
    }

    await updateDoc(doc(db, 'bookings', bookingId), {
        status: 'cancelled',
        cancellationDate: now.toISOString(),
        cancellationReason: reason,
        refundAmount,
        refundStatus
    });
};

export const requestRefund = async (bookingId: string, reason: string): Promise<void> => {
    await updateDoc(doc(db, 'bookings', bookingId), {
        status: 'refund_requested',
        refundRequestedAt: new Date().toISOString(),
        cancellationReason: reason
    });
};

export const respondToRefund = async (bookingId: string, approve: boolean): Promise<void> => {
    const status = approve ? 'cancelled' : 'confirmed'; // Revert to confirmed if rejected, or marked as cancelled if approved
    const refundStatus = approve ? 'completed' : 'failed';

    await updateDoc(doc(db, 'bookings', bookingId), {
        status,
        refundStatus,
        notes: approve ? 'Refund approved by provider' : 'Refund rejected by provider'
    });
};

// ============================================
// RFQs
// ============================================
export const getRFQsByCustomer = async (customerId: string): Promise<RFQ[]> => {
    const q = query(
        collection(db, 'rfqs'),
        where('customerId', '==', customerId),
        orderBy('createdAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<RFQ>(d));
};

export const getRFQsByCategory = async (categorySlug: string): Promise<RFQ[]> => {
    const cat = await getCategoryBySlug(categorySlug);
    if (!cat) return [];
    const q = query(
        collection(db, 'rfqs'),
        where('categoryId', '==', cat.id),
        where('status', '==', 'open'),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<RFQ>(d));
};

export const createRFQ = async (data: Partial<RFQ>): Promise<RFQ> => {
    const docRef = await addDoc(collection(db, 'rfqs'), {
        ...data,
        status: 'open',
        quotesCount: 0,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<RFQ>(snap);
};

// ============================================
// Quotes
// ============================================
export const getQuotesByRFQ = async (rfqId: string): Promise<Quote[]> => {
    const q = query(collection(db, 'quotes'), where('rfqId', '==', rfqId));
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Quote>(d));
};

export const getQuotesByProvider = async (providerId: string): Promise<Quote[]> => {
    const q = query(collection(db, 'quotes'), where('providerId', '==', providerId));
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Quote>(d));
};

export const submitQuote = async (data: Partial<Quote>): Promise<Quote> => {
    const docRef = await addDoc(collection(db, 'quotes'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<Quote>(snap);
};

// ============================================
// Projects
// ============================================
export const getProjectsByCustomer = async (customerId: string) => {
    const q = query(collection(db, 'projects'), where('customerId', '==', customerId));
    const snap = await getDocs(q);
    const projectList = snap.docs.map(d => mapDoc<any>(d));

    // Fetch milestones for each project
    for (const project of projectList) {
        const mq = query(
            collection(db, 'milestones'),
            where('projectId', '==', project.id),
            orderBy('order', 'asc'),
        );
        const mSnap = await getDocs(mq);
        project.milestones = mSnap.docs.map(m => mapDoc<any>(m));
    }
    return projectList;
};

export const getProjectsByProvider = async (providerId: string) => {
    const q = query(collection(db, 'projects'), where('providerId', '==', providerId));
    const snap = await getDocs(q);
    const projectList = snap.docs.map(d => mapDoc<any>(d));

    for (const project of projectList) {
        const mq = query(
            collection(db, 'milestones'),
            where('projectId', '==', project.id),
            orderBy('order', 'asc'),
        );
        const mSnap = await getDocs(mq);
        project.milestones = mSnap.docs.map(m => mapDoc<any>(m));
    }
    return projectList;
};

export const getProjectById = async (projectId: string) => {
    const snap = await getDoc(doc(db, 'projects', projectId));
    if (!snap.exists()) return null;
    const project = mapDoc<any>(snap);

    const mq = query(
        collection(db, 'milestones'),
        where('projectId', '==', project.id),
        orderBy('order', 'asc'),
    );
    const mSnap = await getDocs(mq);
    project.milestones = mSnap.docs.map(m => mapDoc<any>(m));
    return project;
};

// ============================================
// Products
// ============================================
export const getProductsByProvider = async (providerId: string): Promise<Product[]> => {
    const q = query(
        collection(db, 'products'),
        where('providerId', '==', providerId),
        // orderBy('createdAt', 'desc') // Removed to avoid index requirement for now
    );
    const snap = await getDocs(q);
    return snap.docs
        .map(d => mapDoc<Product>(d))
        .filter(p => p.active !== false); // Filter in memory
};


export const getProductById = async (id: string): Promise<Product | undefined> => {
    const snap = await getDoc(doc(db, 'products', id));
    return snap.exists() ? mapDoc<Product>(snap) : undefined;
};

export const updateProductStock = async (productId: string, quantityChange: number): Promise<void> => {
    const productRef = doc(db, 'products', productId);
    const productSnap = await getDoc(productRef);
    if (productSnap.exists()) {
        const currentStock = productSnap.data().stock || 0;
        await updateDoc(productRef, { stock: Math.max(0, currentStock + quantityChange) });
    }
};


// ============================================
// Orders
// ============================================
export const createOrder = async (data: Omit<Order, 'id' | 'createdAt'>): Promise<Order> => {
    const docRef = await addDoc(collection(db, 'orders'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<Order>(snap);
};

export const getOrdersByCustomer = async (customerId: string): Promise<Order[]> => {
    const q = query(
        collection(db, 'orders'),
        where('customerId', '==', customerId),
        orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Order>(d));
};

export const getOrdersByProvider = async (providerId: string): Promise<Order[]> => {
    const q = query(
        collection(db, 'orders'),
        where('providerId', '==', providerId),
        orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Order>(d));
};

// ============================================
// Reviews
// ============================================
export const getReviewsByProvider = async (providerId: string): Promise<Review[]> => {
    const q = query(
        collection(db, 'reviews'),
        where('providerId', '==', providerId),
        orderBy('createdAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<Review>(d));
};

export const createReview = async (data: Partial<Review>): Promise<Review> => {
    const docRef = await addDoc(collection(db, 'reviews'), {
        ...data,
        verified: true,
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<Review>(snap);
};

// ============================================
// Messaging (Real-time)
// ============================================

export const subscribeToThreads = (userId: string, callback: (threads: Thread[]) => void) => {
    const q = query(
        collection(db, 'threads'),
        where('participants', 'array-contains', userId),
        orderBy('lastMessageAt', 'desc')
    );
    return onSnapshot(q, (snap) => {
        callback(snap.docs.map(d => mapDoc<Thread>(d)));
    });
};

export const subscribeToMessages = (threadId: string, callback: (messages: Message[]) => void) => {
    const q = query(
        collection(db, 'messages'),
        where('threadId', '==', threadId),
        orderBy('createdAt', 'asc')
    );
    return onSnapshot(q, (snap) => {
        callback(snap.docs.map(d => mapDoc<Message>(d)));
    });
};

export const sendMessage = async (threadId: string, senderId: string, senderName: string, text: string) => {
    const msgData = {
        threadId,
        senderId,
        senderName,
        text,
        attachments: [],
        readBy: [senderId],
        createdAt: new Date().toISOString(), // Use ISO string for consistent frontend sorting
    };

    // 1. Add message
    await addDoc(collection(db, 'messages'), msgData);

    // 2. Update parent thread
    const threadRef = doc(db, 'threads', threadId);
    const threadSnap = await getDoc(threadRef);
    if (threadSnap.exists()) {
        const thread = threadSnap.data() as Thread;
        // Increment unread count for everyone EXCEPT the sender
        const unreadUpdates: Record<string, any> = {};
        thread.participants.forEach(p => {
            if (p !== senderId) {
                unreadUpdates[`unreadCount.${p}`] = increment(1);
            }
        });

        await updateDoc(threadRef, {
            lastMessage: text,
            lastMessageAt: new Date().toISOString(),
            ...unreadUpdates
        });
    }
};

export const markThreadAsRead = async (threadId: string, userId: string) => {
    const threadRef = doc(db, 'threads', threadId);
    await updateDoc(threadRef, {
        [`unreadCount.${userId}`]: 0
    });
};

export const createThread = async (contextType: 'booking' | 'rfq' | 'project' | 'support', contextId: string, participants: string[]) => {
    // Check if thread already exists for this context
    const q = query(
        collection(db, 'threads'),
        where('contextType', '==', contextType),
        where('contextId', '==', contextId)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
        return snap.docs[0].id; // Return existing thread
    }

    // Create new thread
    const newThread = {
        contextType,
        contextId,
        participants,
        unreadCount: participants.reduce((acc, p) => ({ ...acc, [p]: 0 }), {}),
        createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, 'threads'), newThread);
    return docRef.id;
};

// ============================================
// Verifications
// ============================================
export const getVerificationsByProvider = async (providerId: string) => {
    const q = query(collection(db, 'verifications'), where('providerId', '==', providerId));
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<any>(d));
};

export const getPendingVerifications = async () => {
    const q = query(collection(db, 'verifications'), where('status', '==', 'pending'));
    const snap = await getDocs(q);
    return snap.docs.map(d => mapDoc<any>(d));
};

export const verifyProvider = async (providerId: string, verified: boolean) => {
    const providerRef = doc(db, 'providers', providerId);
    await updateDoc(providerRef, { verified });
};

// ============================================
// Categories
// ============================================
export const createCategory = async (categoryData: Omit<Category, 'id'>) => {
    await addDoc(collection(db, 'categories'), categoryData);
};

// ============================================
// Support
// ============================================
export const getSupportTickets = async () => {
    const snap = await getDocs(collection(db, 'supportTickets'));
    return snap.docs.map(d => mapDoc<any>(d));
};

export const resolveTicket = async (ticketId: string) => {
    const ticketRef = doc(db, 'supportTickets', ticketId);
    await updateDoc(ticketRef, { status: 'resolved' });
};

// ============================================
// Data Export
// ============================================
export const exportProviderData = async (providerId: string, format: 'csv' | 'json') => {
    const [bSnap, rSnap, sSnap] = await Promise.all([
        getDocs(query(collection(db, 'bookings'), where('providerId', '==', providerId))),
        getDocs(query(collection(db, 'reviews'), where('providerId', '==', providerId))),
        getDocs(query(collection(db, 'services'), where('providerId', '==', providerId))),
    ]);

    const providerBookings = bSnap.docs.map(d => mapDoc<Booking>(d));
    const providerReviews = rSnap.docs.map(d => mapDoc<Review>(d));
    const providerServices = sSnap.docs.map(d => mapDoc<Service>(d));

    const data = { bookings: providerBookings, reviews: providerReviews, services: providerServices };

    if (format === 'json') {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `servilocal-export-${providerId}.json`;
        a.click();
        URL.revokeObjectURL(url);
    } else {
        const header = 'ID,Service,Date,Time,Status,Total\n';
        const rows = providerBookings.map(b => `${b.id},${b.serviceName},${b.date},${b.time},${b.status},${b.totalAmount}`).join('\n');
        const blob = new Blob([header + rows], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `servilocal-export-${providerId}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

// ============================================
// Services CRUD (provider panel)
// ============================================
export const createService = async (data: Partial<Service>): Promise<Service> => {
    const docRef = await addDoc(collection(db, 'services'), {
        ...data,
        currency: 'EUR',
        active: true,
        createdAt: serverTimestamp(),
    });
    const snap = await getDoc(docRef);
    return mapDoc<Service>(snap);
};

export const updateService = async (id: string, data: Partial<Service>): Promise<Service | null> => {
    const ref = doc(db, 'services', id);
    await updateDoc(ref, data);
    const snap = await getDoc(ref);
    return snap.exists() ? mapDoc<Service>(snap) : null;
};

export const deleteService = async (id: string): Promise<boolean> => {
    const ref = doc(db, 'services', id);
    await updateDoc(ref, { active: false });
    return true;
};

// ============================================
// Stripe Connect & Checkout
// ============================================
import { getFunctions, httpsCallable } from 'firebase/functions';

const functions = getFunctions(app, 'us-central1');

export const connectStripeAccount = async (returnUrl: string, refreshUrl: string): Promise<{ url: string }> => {
    try {
        const createAccount = httpsCallable<{ returnUrl: string, refreshUrl: string }, { url: string }>(functions, 'createStripeConnectedAccount');
        const result = await createAccount({ returnUrl, refreshUrl });
        return result.data;
    } catch (error) {
        console.error("Error creating Stripe account link:", error);
        throw error;
    }
};

export const startCheckoutSession = async (bookingId: string, amount: number, successUrl: string, cancelUrl: string): Promise<{ id: string, url: string }> => {
    try {
        const createSession = httpsCallable<{ bookingId: string, amount: number, successUrl: string, cancelUrl: string }, { id: string, url: string }>(functions, 'createCheckoutSession');
        const result = await createSession({ bookingId, amount, successUrl, cancelUrl });
        return result.data;
    } catch (error) {
        console.error("Error creating Checkout Session:", error);
        throw error;
    }
};
