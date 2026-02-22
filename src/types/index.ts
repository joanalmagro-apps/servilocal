// ============================================
// ServiLocal — TypeScript Type Definitions
// ============================================

// Category types for hybrid model
export type CategoryType = 'A' | 'B' | 'C';

export type UserRole = 'customer' | 'provider' | 'admin';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show' | 'refund_requested';
export type RFQStatus = 'open' | 'quoted' | 'accepted' | 'expired' | 'cancelled';
export type QuoteStatus = 'pending' | 'accepted' | 'rejected' | 'expired';
export type ProjectStatus = 'active' | 'paused' | 'completed' | 'disputed';
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'released';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'refunded' | 'failed';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'ready_for_pickup' | 'delivered' | 'completed' | 'cancelled' | 'refunded';
export type DisputeStatus = 'open' | 'investigating' | 'resolved' | 'escalated';
export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export interface User {
    uid: string;
    email: string;
    displayName: string;
    role: UserRole;
    phone?: string;
    avatar?: string;
    locale: 'es' | 'en';
    createdAt: string;
}

export interface Provider {
    uid: string;
    businessName: string;
    slug: string;
    description: string;
    shortDescription: string;
    category: string;
    categoryType: CategoryType;
    location: {
        address: string;
        city: string;
        province: string;
        postalCode: string;
        lat: number;
        lng: number;
    };
    phone: string;
    email: string;
    website?: string;
    coverImage?: string;
    logo?: string;
    gallery: string[];
    verified: boolean;
    verificationBadges: string[];
    stripeAccountId?: string;
    rating: number;
    reviewCount: number;
    settings: {
        cancellationPolicy: CancellationPolicy;
        depositPercent: number;
        advanceBookingDays: number;
        autoAcceptBookings: boolean;
    };
    schedule: WeekSchedule;
    createdAt: string;
}

export interface WeekSchedule {
    [day: string]: { open: string; close: string; closed: boolean };
}

export interface CancellationPolicy {
    freeCancelHours: number;
    penaltyPercent: number;
    description: string;
}

export interface Service {
    id: string;
    providerId: string;
    name: string;
    description: string;
    category: string;
    duration: number; // minutes
    price: number;
    currency: string;
    requiresQuote: boolean;
    depositRequired: boolean;
    depositPercent: number;
    image?: string;
    active: boolean;
    createdAt: string;
}

export interface Booking {
    id: string;
    serviceId: string;
    serviceName: string;
    providerId: string;
    providerName: string;
    customerId?: string;
    guestName?: string;
    guestEmail?: string;
    guestPhone?: string;
    date: string;
    time: string;
    duration: number;
    status: BookingStatus;
    totalAmount: number;
    depositAmount: number;
    paymentIntentId?: string;
    cancellationPolicy: CancellationPolicy;
    notes?: string;
    cancellationDate?: string;
    cancellationReason?: string;
    refundRequestedAt?: string;
    refundAmount?: number;
    refundStatus?: PaymentStatus;
    createdAt: string;
}

export interface RFQ {
    id: string;
    customerId: string;
    customerName: string;
    categoryId: string;
    categoryName: string;
    title: string;
    description: string;
    photos: string[];
    measurements?: string;
    address: string;
    city: string;
    preferredDates: string[];
    estimatedBudget: { min: number; max: number };
    status: RFQStatus;
    quotesCount: number;
    expiresAt: string;
    createdAt: string;
}

export interface Quote {
    id: string;
    rfqId: string;
    providerId: string;
    providerName: string;
    providerRating: number;
    providerVerified: boolean;
    price: number;
    description: string;
    timeline: string;
    materials: { name: string; cost: number }[];
    validUntil: string;
    status: QuoteStatus;
    createdAt: string;
}

export interface Project {
    id: string;
    quoteId: string;
    rfqId: string;
    providerId: string;
    providerName: string;
    customerId: string;
    customerName: string;
    title: string;
    status: ProjectStatus;
    totalAmount: number;
    depositAmount: number;
    paidAmount: number;
    milestones: Milestone[];
    createdAt: string;
}

export interface Milestone {
    id: string;
    projectId: string;
    title: string;
    description: string;
    amount: number;
    order: number;
    status: MilestoneStatus;
    dueDate: string;
    completedAt?: string;
}

export interface Payment {
    id: string;
    type: 'deposit' | 'milestone' | 'full' | 'refund';
    entityType: 'booking' | 'project';
    entityId: string;
    amount: number;
    currency: string;
    status: PaymentStatus;
    stripePaymentId?: string;
    createdAt: string;
}

export interface Dispute {
    id: string;
    entityType: 'booking' | 'project';
    entityId: string;
    filedBy: string;
    filedByName: string;
    reason: string;
    description: string;
    status: DisputeStatus;
    resolution?: string;
    assignedTo?: string;
    createdAt: string;
}

export interface Review {
    id: string;
    providerId: string;
    entityType: 'booking' | 'project';
    entityId: string;
    authorId: string;
    authorName: string;
    authorAvatar?: string;
    rating: number;
    text: string;
    verified: boolean;
    response?: string;
    responseDate?: string;
    createdAt: string;
}

export interface Thread {
    id: string;
    contextType: 'booking' | 'rfq' | 'project' | 'support';
    contextId: string;
    participants: string[];
    lastMessage?: string;
    lastMessageAt?: string;
    unreadCount: { [userId: string]: number };
    createdAt: string;
}

export interface Message {
    id: string;
    threadId: string;
    senderId: string;
    senderName: string;
    text: string;
    attachments: string[];
    readBy: string[];
    createdAt: string;
}

export interface Category {
    id: string;
    name: string;
    nameEn: string;
    slug: string;
    type: CategoryType;
    icon: string;
    description: string;
    requiresInsurance: boolean;
    requiredCerts: string[];
}

export interface Verification {
    id: string;
    providerId: string;
    type: 'autonomo' | 'empresa' | 'seguro_rc' | 'certificado';
    documentUrl: string;
    label: string;
    status: VerificationStatus;
    reviewNotes?: string;
    verifiedAt?: string;
    createdAt: string;
}

export interface SupportTicket {
    id: string;
    userId: string;
    userName: string;
    subject: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    assignedTo?: string;
    createdAt: string;
}

// Pricing transparency
export interface PlatformFees {
    bookingCommission: number; // percentage
    rfqCommission: number;
    subscriptionMonthly: number;
    paymentProcessingFee: number; // Stripe fee passthrough
}

export interface Product {
    id: string;
    providerId: string;
    name: string;
    description: string;
    category: string;
    price: number;
    currency: string;
    stock: number;
    images: string[];
    weight?: number; // In grams
    dimensions?: { length: number; width: number; height: number }; // In cm
    active: boolean;
    createdAt: string;
}

export interface Order {
    id: string;
    customerId: string;
    customerName: string;
    providerId: string;
    providerName: string;
    items: OrderItem[];
    totalAmount: number;
    currency: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentIntentId?: string;
    deliveryMethod: 'pickup' | 'shipping';
    shippingAddress?: {
        name: string;
        address: string;
        city: string;
        province: string;
        postalCode: string;
        country: string;
    };
    notes?: string;
    createdAt: string;
}

export interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    price: number;
}
