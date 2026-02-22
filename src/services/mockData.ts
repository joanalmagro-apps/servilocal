import type { Category, Provider, Service, Booking, RFQ, Quote, Project, Milestone, Review, Thread, Message, Verification, SupportTicket } from '@/types';

// ============================================
// Categories
// ============================================
export const categories: Category[] = [
    { id: 'cat-1', name: 'Peluquería', nameEn: 'Hairdresser', slug: 'peluqueria', type: 'A', icon: '💇‍♀️', description: 'Corte, color, peinado', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-2', name: 'Uñas y Estética', nameEn: 'Nails & Beauty', slug: 'unas-estetica', type: 'A', icon: '💅', description: 'Manicura, pedicura, tratamientos', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-3', name: 'Barbería', nameEn: 'Barber', slug: 'barberia', type: 'A', icon: '✂️', description: 'Corte, afeitado, arreglo de barba', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-4', name: 'Masajes', nameEn: 'Massage', slug: 'masajes', type: 'A', icon: '💆', description: 'Masajes relajantes y terapéuticos', requiresInsurance: true, requiredCerts: [] },
    { id: 'cat-5', name: 'Clases', nameEn: 'Classes', slug: 'clases', type: 'A', icon: '📚', description: 'Clases particulares y grupales', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-6', name: 'Estudios de Música', nameEn: 'Music Studio', slug: 'musica', type: 'A', icon: '🎵', description: 'Alquiler por horas', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-7', name: 'Fontanería', nameEn: 'Plumbing', slug: 'fontaneria', type: 'B', icon: '🔧', description: 'Reparaciones e instalaciones', requiresInsurance: true, requiredCerts: ['fontaneria'] },
    { id: 'cat-8', name: 'Electricistas', nameEn: 'Electricians', slug: 'electricistas', type: 'B', icon: '⚡', description: 'Instalaciones y reparaciones', requiresInsurance: true, requiredCerts: ['electricidad'] },
    { id: 'cat-9', name: 'Albañilería', nameEn: 'Building', slug: 'albanileria', type: 'B', icon: '🧱', description: 'Obras y reformas', requiresInsurance: true, requiredCerts: [] },
    { id: 'cat-10', name: 'Carpintería', nameEn: 'Carpentry', slug: 'carpinteria', type: 'B', icon: '🪵', description: 'Muebles a medida, reparaciones', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-11', name: 'Reformas', nameEn: 'Renovation', slug: 'reformas', type: 'B', icon: '🏗️', description: 'Reformas integrales', requiresInsurance: true, requiredCerts: [] },
    { id: 'cat-12', name: 'Cristalería', nameEn: 'Glazing', slug: 'cristaleria', type: 'C', icon: '🪟', description: 'Cristales, mamparas, espejos', requiresInsurance: true, requiredCerts: [] },
    { id: 'cat-13', name: 'Textil a Medida', nameEn: 'Custom Textile', slug: 'textil', type: 'C', icon: '🧵', description: 'Confección, cortinas, tapicería', requiresInsurance: false, requiredCerts: [] },
    { id: 'cat-14', name: 'Eventos y Sonido', nameEn: 'Events & Sound', slug: 'eventos', type: 'C', icon: '🎤', description: 'Sonido, iluminación, eventos', requiresInsurance: true, requiredCerts: [] },
];

// ============================================
// Providers
// ============================================
export const providers: Provider[] = [
    {
        uid: 'provider-1',
        businessName: 'Estilo Carlos',
        slug: 'estilo-carlos',
        description: 'Barbería moderna en el corazón de Madrid. Más de 10 años de experiencia en corte masculino, afeitado clásico y arreglo de barba. Ambiente premium con atención personalizada.',
        shortDescription: 'Barbería premium en Madrid',
        category: 'barberia',
        categoryType: 'A',
        location: { address: 'Calle Gran Vía 42', city: 'Madrid', province: 'Madrid', postalCode: '28013', lat: 40.4200, lng: -3.7025 },
        phone: '+34 623 456 789',
        email: 'carlos@estilocarlos.es',
        website: 'https://estilocarlos.es',
        coverImage: '',
        logo: '',
        gallery: [],
        verified: true,
        verificationBadges: ['autonomo', 'seguro_rc'],
        stripeAccountId: 'acct_demo_1',
        rating: 4.8,
        reviewCount: 127,
        settings: {
            cancellationPolicy: { freeCancelHours: 24, penaltyPercent: 50, description: 'Cancelación gratuita hasta 24h antes. Penalización del 50% después.' },
            depositPercent: 20,
            advanceBookingDays: 30,
            autoAcceptBookings: true,
        },
        schedule: {
            monday: { open: '09:00', close: '20:00', closed: false },
            tuesday: { open: '09:00', close: '20:00', closed: false },
            wednesday: { open: '09:00', close: '20:00', closed: false },
            thursday: { open: '09:00', close: '20:00', closed: false },
            friday: { open: '09:00', close: '21:00', closed: false },
            saturday: { open: '10:00', close: '15:00', closed: false },
            sunday: { open: '', close: '', closed: true },
        },
        createdAt: '2026-01-10T10:00:00Z',
    },
    {
        uid: 'provider-2',
        businessName: 'Nails by Ana',
        slug: 'nails-by-ana',
        description: 'Centro de estética especializado en nail art, manicura semipermanente y tratamientos de belleza. Utilizamos productos veganos y cruelty-free.',
        shortDescription: 'Nail art y estética en Barcelona',
        category: 'unas-estetica',
        categoryType: 'A',
        location: { address: 'Passeig de Gràcia 85', city: 'Barcelona', province: 'Barcelona', postalCode: '08008', lat: 41.3948, lng: 2.1635 },
        phone: '+34 634 567 890',
        email: 'ana@nailsbyana.es',
        coverImage: '',
        logo: '',
        gallery: [],
        verified: true,
        verificationBadges: ['autonomo'],
        rating: 4.9,
        reviewCount: 89,
        settings: {
            cancellationPolicy: { freeCancelHours: 12, penaltyPercent: 100, description: 'Cancelación gratuita hasta 12h antes. Sin reembolso después.' },
            depositPercent: 30,
            advanceBookingDays: 14,
            autoAcceptBookings: true,
        },
        schedule: {
            monday: { open: '10:00', close: '19:00', closed: false },
            tuesday: { open: '10:00', close: '19:00', closed: false },
            wednesday: { open: '10:00', close: '19:00', closed: false },
            thursday: { open: '10:00', close: '19:00', closed: false },
            friday: { open: '10:00', close: '19:00', closed: false },
            saturday: { open: '10:00', close: '14:00', closed: false },
            sunday: { open: '', close: '', closed: true },
        },
        createdAt: '2026-01-12T10:00:00Z',
    },
    {
        uid: 'provider-3',
        businessName: 'ElectroFix Madrid',
        slug: 'electrofix-madrid',
        description: 'Servicio de electricidad profesional. Instalaciones eléctricas, reparaciones, certificados de instalación eléctrica (boletines). Autorizados por la Comunidad de Madrid.',
        shortDescription: 'Electricistas certificados en Madrid',
        category: 'electricistas',
        categoryType: 'B',
        location: { address: 'Calle Alcalá 120', city: 'Madrid', province: 'Madrid', postalCode: '28009', lat: 40.4235, lng: -3.6765 },
        phone: '+34 645 678 901',
        email: 'info@electrofixmadrid.es',
        website: 'https://electrofixmadrid.es',
        coverImage: '',
        logo: '',
        gallery: [],
        verified: true,
        verificationBadges: ['empresa', 'seguro_rc', 'certificado'],
        rating: 4.7,
        reviewCount: 64,
        settings: {
            cancellationPolicy: { freeCancelHours: 48, penaltyPercent: 0, description: 'Cancelación gratuita hasta 48h antes del presupuesto.' },
            depositPercent: 30,
            advanceBookingDays: 60,
            autoAcceptBookings: false,
        },
        schedule: {
            monday: { open: '08:00', close: '18:00', closed: false },
            tuesday: { open: '08:00', close: '18:00', closed: false },
            wednesday: { open: '08:00', close: '18:00', closed: false },
            thursday: { open: '08:00', close: '18:00', closed: false },
            friday: { open: '08:00', close: '15:00', closed: false },
            saturday: { open: '', close: '', closed: true },
            sunday: { open: '', close: '', closed: true },
        },
        createdAt: '2026-01-08T10:00:00Z',
    },
    {
        uid: 'provider-4',
        businessName: 'CristalArt Valencia',
        slug: 'cristalart-valencia',
        description: 'Cristalería integral: mamparas de baño, espejos a medida, cristales de seguridad, vidrieras decorativas. Venta e instalación profesional.',
        shortDescription: 'Cristalería y mamparas en Valencia',
        category: 'cristaleria',
        categoryType: 'C',
        location: { address: 'Av. del Puerto 55', city: 'Valencia', province: 'Valencia', postalCode: '46021', lat: 39.4625, lng: -0.3345 },
        phone: '+34 656 789 012',
        email: 'info@cristalart.es',
        coverImage: '',
        logo: '',
        gallery: [],
        verified: true,
        verificationBadges: ['empresa', 'seguro_rc'],
        rating: 4.6,
        reviewCount: 42,
        settings: {
            cancellationPolicy: { freeCancelHours: 72, penaltyPercent: 25, description: 'Cancelación gratuita hasta 72h antes. 25% de penalización después.' },
            depositPercent: 40,
            advanceBookingDays: 45,
            autoAcceptBookings: false,
        },
        schedule: {
            monday: { open: '09:00', close: '18:00', closed: false },
            tuesday: { open: '09:00', close: '18:00', closed: false },
            wednesday: { open: '09:00', close: '18:00', closed: false },
            thursday: { open: '09:00', close: '18:00', closed: false },
            friday: { open: '09:00', close: '14:00', closed: false },
            saturday: { open: '', close: '', closed: true },
            sunday: { open: '', close: '', closed: true },
        },
        createdAt: '2026-01-05T10:00:00Z',
    },
    {
        uid: 'provider-5',
        businessName: 'Peluquería Sofía',
        slug: 'peluqueria-sofia',
        description: 'Salón de peluquería unisex con servicios de corte, coloración, mechas, tratamientos capilares y peinados para eventos. Productos orgánicos.',
        shortDescription: 'Peluquería unisex en Sevilla',
        category: 'peluqueria',
        categoryType: 'A',
        location: { address: 'Av. de la Constitución 18', city: 'Sevilla', province: 'Sevilla', postalCode: '41001', lat: 37.3861, lng: -5.9922 },
        phone: '+34 667 890 123',
        email: 'sofia@peluqueriasofia.es',
        coverImage: '',
        logo: '',
        gallery: [],
        verified: false,
        verificationBadges: ['autonomo'],
        rating: 4.5,
        reviewCount: 35,
        settings: {
            cancellationPolicy: { freeCancelHours: 6, penaltyPercent: 100, description: 'Cancelación gratuita hasta 6h antes.' },
            depositPercent: 0,
            advanceBookingDays: 14,
            autoAcceptBookings: true,
        },
        schedule: {
            monday: { open: '', close: '', closed: true },
            tuesday: { open: '09:30', close: '19:30', closed: false },
            wednesday: { open: '09:30', close: '19:30', closed: false },
            thursday: { open: '09:30', close: '19:30', closed: false },
            friday: { open: '09:30', close: '20:00', closed: false },
            saturday: { open: '10:00', close: '14:00', closed: false },
            sunday: { open: '', close: '', closed: true },
        },
        createdAt: '2026-01-15T10:00:00Z',
    },
];

// ============================================
// Services
// ============================================
export const services: Service[] = [
    // Provider 1 - Barbería (Type A)
    { id: 'srv-1', providerId: 'provider-1', name: 'Corte clásico', description: 'Corte de pelo masculino con lavado y secado', category: 'barberia', duration: 30, price: 18, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-10T10:00:00Z' },
    { id: 'srv-2', providerId: 'provider-1', name: 'Corte + Barba', description: 'Corte de pelo y arreglo de barba completo', category: 'barberia', duration: 45, price: 28, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 20, active: true, createdAt: '2026-01-10T10:00:00Z' },
    { id: 'srv-3', providerId: 'provider-1', name: 'Afeitado clásico', description: 'Afeitado con navaja, toalla caliente y after shave', category: 'barberia', duration: 30, price: 15, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-10T10:00:00Z' },
    // Provider 2 - Nails (Type A)
    { id: 'srv-4', providerId: 'provider-2', name: 'Manicura semipermanente', description: 'Esmaltado semipermanente con diseño básico', category: 'unas-estetica', duration: 60, price: 35, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 30, active: true, createdAt: '2026-01-12T10:00:00Z' },
    { id: 'srv-5', providerId: 'provider-2', name: 'Pedicura spa', description: 'Pedicura completa con tratamiento hidratante y masaje', category: 'unas-estetica', duration: 75, price: 45, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 30, active: true, createdAt: '2026-01-12T10:00:00Z' },
    { id: 'srv-6', providerId: 'provider-2', name: 'Nail art premium', description: 'Diseño artístico personalizado con cristales y decoración', category: 'unas-estetica', duration: 90, price: 55, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 30, active: true, createdAt: '2026-01-12T10:00:00Z' },
    // Provider 3 - Electricista (Type B)
    { id: 'srv-7', providerId: 'provider-3', name: 'Instalación eléctrica vivienda', description: 'Instalación completa o parcial de cableado eléctrico', category: 'electricistas', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: true, depositPercent: 30, active: true, createdAt: '2026-01-08T10:00:00Z' },
    { id: 'srv-8', providerId: 'provider-3', name: 'Boletín eléctrico (CIE)', description: 'Certificado de instalación eléctrica oficial', category: 'electricistas', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-08T10:00:00Z' },
    { id: 'srv-9', providerId: 'provider-3', name: 'Reparación urgente', description: 'Diagnóstico y reparación de averías eléctricas', category: 'electricistas', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-08T10:00:00Z' },
    // Provider 4 - Cristalería (Type C - mixed)
    { id: 'srv-10', providerId: 'provider-4', name: 'Mampara de baño estándar', description: 'Mampara de cristal templado con instalación incluida', category: 'cristaleria', duration: 0, price: 450, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 40, active: true, createdAt: '2026-01-05T10:00:00Z' },
    { id: 'srv-11', providerId: 'provider-4', name: 'Espejo a medida', description: 'Fabricación e instalación de espejo a medida', category: 'cristaleria', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: true, depositPercent: 40, active: true, createdAt: '2026-01-05T10:00:00Z' },
    { id: 'srv-12', providerId: 'provider-4', name: 'Cristal de seguridad', description: 'Suministro e instalación de cristal de seguridad laminado', category: 'cristaleria', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: true, depositPercent: 40, active: true, createdAt: '2026-01-05T10:00:00Z' },
    // Provider 5 - Peluquería (Type A)
    { id: 'srv-13', providerId: 'provider-5', name: 'Corte señora', description: 'Corte, lavado y secado', category: 'peluqueria', duration: 45, price: 25, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-15T10:00:00Z' },
    { id: 'srv-14', providerId: 'provider-5', name: 'Color completo', description: 'Tinte completo con productos orgánicos', category: 'peluqueria', duration: 90, price: 55, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true, createdAt: '2026-01-15T10:00:00Z' },
    { id: 'srv-15', providerId: 'provider-5', name: 'Mechas balayage', description: 'Técnica balayage natural con tratamiento hidratante', category: 'peluqueria', duration: 120, price: 85, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 20, active: true, createdAt: '2026-01-15T10:00:00Z' },
];

// ============================================
// Bookings
// ============================================
export const bookings: Booking[] = [
    {
        id: 'book-1', serviceId: 'srv-2', serviceName: 'Corte + Barba', providerId: 'provider-1', providerName: 'Estilo Carlos',
        customerId: 'customer-1', date: '2026-02-25', time: '10:30', duration: 45, status: 'confirmed',
        totalAmount: 28, depositAmount: 5.60, cancellationPolicy: { freeCancelHours: 24, penaltyPercent: 50, description: '' },
        createdAt: '2026-02-20T14:00:00Z',
    },
    {
        id: 'book-2', serviceId: 'srv-4', serviceName: 'Manicura semipermanente', providerId: 'provider-2', providerName: 'Nails by Ana',
        customerId: 'customer-1', date: '2026-02-27', time: '16:00', duration: 60, status: 'pending',
        totalAmount: 35, depositAmount: 10.50, cancellationPolicy: { freeCancelHours: 12, penaltyPercent: 100, description: '' },
        createdAt: '2026-02-21T09:00:00Z',
    },
    {
        id: 'book-3', serviceId: 'srv-1', serviceName: 'Corte clásico', providerId: 'provider-1', providerName: 'Estilo Carlos',
        guestName: 'Pedro Ruiz', guestEmail: 'pedro@gmail.com', guestPhone: '+34 611 222 333',
        date: '2026-02-24', time: '11:00', duration: 30, status: 'confirmed',
        totalAmount: 18, depositAmount: 0, cancellationPolicy: { freeCancelHours: 24, penaltyPercent: 50, description: '' },
        createdAt: '2026-02-19T11:00:00Z',
    },
];

// ============================================
// RFQs
// ============================================
export const rfqs: RFQ[] = [
    {
        id: 'rfq-1', customerId: 'customer-1', customerName: 'María García',
        categoryId: 'cat-8', categoryName: 'Electricistas',
        title: 'Instalación eléctrica piso reforma',
        description: 'Necesito rehacer toda la instalación eléctrica de un piso de 80m² en Madrid centro. El piso es antiguo (años 60) y necesita actualización completa del cuadro eléctrico y cableado.',
        photos: [],
        measurements: '80m², 3 habitaciones, 2 baños, cocina, salón',
        address: 'Calle Fuencarral 55, Madrid',
        city: 'Madrid',
        preferredDates: ['2026-03-01', '2026-03-15'],
        estimatedBudget: { min: 3000, max: 6000 },
        status: 'quoted',
        quotesCount: 2,
        expiresAt: '2026-03-10T23:59:59Z',
        createdAt: '2026-02-18T10:00:00Z',
    },
    {
        id: 'rfq-2', customerId: 'customer-1', customerName: 'María García',
        categoryId: 'cat-12', categoryName: 'Cristalería',
        title: 'Espejo grande para salón',
        description: 'Quiero un espejo a medida de 1.80m x 1.20m para el salón. Pared de ladrillo, necesito instalación incluida.',
        photos: [],
        measurements: '1.80m alto x 1.20m ancho',
        address: 'Av. del Puerto 12, Valencia',
        city: 'Valencia',
        preferredDates: ['2026-03-05'],
        estimatedBudget: { min: 200, max: 500 },
        status: 'open',
        quotesCount: 0,
        expiresAt: '2026-03-15T23:59:59Z',
        createdAt: '2026-02-20T15:00:00Z',
    },
];

// ============================================
// Quotes
// ============================================
export const quotes: Quote[] = [
    {
        id: 'quote-1', rfqId: 'rfq-1', providerId: 'provider-3', providerName: 'ElectroFix Madrid',
        providerRating: 4.7, providerVerified: true,
        price: 4200,
        description: 'Instalación eléctrica completa: cuadro eléctrico nuevo, cableado por canalizaciones, puntos de luz y enchufes según normativa REBT. Incluye boletín.',
        timeline: '8-10 días laborables',
        materials: [
            { name: 'Cuadro eléctrico 40 módulos', cost: 320 },
            { name: 'Cableado (500m)', cost: 450 },
            { name: 'Mecanismos (enchufes, interruptores)', cost: 380 },
        ],
        validUntil: '2026-03-05T23:59:59Z',
        status: 'pending',
        createdAt: '2026-02-19T14:00:00Z',
    },
    {
        id: 'quote-2', rfqId: 'rfq-1', providerId: 'provider-3', providerName: 'Electricidad Ramírez',
        providerRating: 4.3, providerVerified: true,
        price: 3800,
        description: 'Renovación completa de la instalación eléctrica. Cuadro nuevo, recableado, mecanismos de gama media. Certificado incluido.',
        timeline: '10-12 días laborables',
        materials: [
            { name: 'Cuadro eléctrico', cost: 280 },
            { name: 'Cableado completo', cost: 400 },
            { name: 'Mecanismos estándar', cost: 250 },
        ],
        validUntil: '2026-03-03T23:59:59Z',
        status: 'pending',
        createdAt: '2026-02-20T09:00:00Z',
    },
];

// ============================================
// Projects
// ============================================
export const projects: Project[] = [
    {
        id: 'proj-1', quoteId: 'quote-1', rfqId: 'rfq-1',
        providerId: 'provider-3', providerName: 'ElectroFix Madrid',
        customerId: 'customer-1', customerName: 'María García',
        title: 'Instalación eléctrica piso reforma',
        status: 'active',
        totalAmount: 4200, depositAmount: 1260, paidAmount: 1260,
        milestones: [],
        createdAt: '2026-02-21T10:00:00Z',
    },
];

export const milestones: Milestone[] = [
    { id: 'ms-1', projectId: 'proj-1', title: 'Señal inicial', description: 'Depósito del 30%', amount: 1260, order: 1, status: 'completed', dueDate: '2026-02-22', completedAt: '2026-02-21T10:00:00Z' },
    { id: 'ms-2', projectId: 'proj-1', title: 'Fase 1: Cuadro eléctrico', description: 'Instalación del nuevo cuadro eléctrico', amount: 1200, order: 2, status: 'in_progress', dueDate: '2026-03-01' },
    { id: 'ms-3', projectId: 'proj-1', title: 'Fase 2: Cableado', description: 'Cableado completo del piso', amount: 1000, order: 3, status: 'pending', dueDate: '2026-03-08' },
    { id: 'ms-4', projectId: 'proj-1', title: 'Fase 3: Mecanismos y cierre', description: 'Instalación de mecanismos, pruebas y boletín', amount: 740, order: 4, status: 'pending', dueDate: '2026-03-12' },
];

// ============================================
// Reviews
// ============================================
export const reviews: Review[] = [
    { id: 'rev-1', providerId: 'provider-1', entityType: 'booking', entityId: 'book-old-1', authorId: 'user-x1', authorName: 'Laura M.', rating: 5, text: 'Carlos es un artista. El mejor corte que me han hecho nunca. Ambiente genial y trato impecable.', verified: true, createdAt: '2026-02-10T10:00:00Z' },
    { id: 'rev-2', providerId: 'provider-1', entityType: 'booking', entityId: 'book-old-2', authorId: 'user-x2', authorName: 'Juan P.', rating: 5, text: 'Llevo 2 años viniendo. Siempre salgo contento. Muy puntual y profesional.', verified: true, response: '¡Gracias Juan! Un placer tenerte siempre.', responseDate: '2026-02-11T10:00:00Z', createdAt: '2026-02-08T10:00:00Z' },
    { id: 'rev-3', providerId: 'provider-1', entityType: 'booking', entityId: 'book-old-3', authorId: 'user-x3', authorName: 'Miguel R.', rating: 4, text: 'Buen corte pero tuve que esperar 15 minutos. Por lo demás, todo perfecto.', verified: true, createdAt: '2026-02-05T10:00:00Z' },
    { id: 'rev-4', providerId: 'provider-2', entityType: 'booking', entityId: 'book-old-4', authorId: 'user-x4', authorName: 'Sofía L.', rating: 5, text: '¡Increíble! El nail art de Ana es una pasada. Productos de calidad y el resultado dura semanas.', verified: true, createdAt: '2026-02-12T10:00:00Z' },
    { id: 'rev-5', providerId: 'provider-3', entityType: 'project', entityId: 'proj-old-1', authorId: 'user-x5', authorName: 'Antonio G.', rating: 5, text: 'Profesionales de verdad. Hicieron toda la instalación de mi piso en una semana. Limpieza y orden impecable.', verified: true, createdAt: '2026-01-30T10:00:00Z' },
    { id: 'rev-6', providerId: 'provider-4', entityType: 'project', entityId: 'proj-old-2', authorId: 'user-x6', authorName: 'Carmen V.', rating: 4, text: 'La mampara quedó perfecta. Tardaron algo más de lo previsto pero el resultado merece la pena.', verified: true, createdAt: '2026-02-15T10:00:00Z' },
];

// ============================================
// Threads / Messages
// ============================================
export const threads: Thread[] = [
    {
        id: 'thread-1', contextType: 'booking', contextId: 'book-1',
        participants: ['customer-1', 'provider-1'],
        lastMessage: '¡Perfecto! Te espero el martes a las 10:30.',
        lastMessageAt: '2026-02-20T15:00:00Z',
        unreadCount: { 'customer-1': 0, 'provider-1': 0 },
        createdAt: '2026-02-20T14:30:00Z',
    },
    {
        id: 'thread-2', contextType: 'rfq', contextId: 'rfq-1',
        participants: ['customer-1', 'provider-3'],
        lastMessage: 'He enviado el presupuesto detallado. ¿Alguna duda?',
        lastMessageAt: '2026-02-19T14:30:00Z',
        unreadCount: { 'customer-1': 1, 'provider-3': 0 },
        createdAt: '2026-02-19T12:00:00Z',
    },
];

export const messages: Message[] = [
    { id: 'msg-1', threadId: 'thread-1', senderId: 'customer-1', senderName: 'María García', text: 'Hola Carlos, he reservado para el martes. ¿Puedo llegar 5 min tarde?', attachments: [], readBy: ['customer-1', 'provider-1'], createdAt: '2026-02-20T14:30:00Z' },
    { id: 'msg-2', threadId: 'thread-1', senderId: 'provider-1', senderName: 'Carlos López', text: '¡Perfecto! Te espero el martes a las 10:30.', attachments: [], readBy: ['customer-1', 'provider-1'], createdAt: '2026-02-20T15:00:00Z' },
    { id: 'msg-3', threadId: 'thread-2', senderId: 'provider-3', senderName: 'ElectroFix Madrid', text: 'He revisado las fotos del piso. La instalación necesita actualización completa. Te envío presupuesto detallado.', attachments: [], readBy: ['provider-3'], createdAt: '2026-02-19T12:00:00Z' },
    { id: 'msg-4', threadId: 'thread-2', senderId: 'provider-3', senderName: 'ElectroFix Madrid', text: 'He enviado el presupuesto detallado. ¿Alguna duda?', attachments: [], readBy: ['provider-3'], createdAt: '2026-02-19T14:30:00Z' },
];

// ============================================
// Verifications
// ============================================
export const verifications: Verification[] = [
    { id: 'ver-1', providerId: 'provider-1', type: 'autonomo', documentUrl: '/docs/autonomo-1.pdf', label: 'Alta autónomos', status: 'approved', verifiedAt: '2026-01-11T10:00:00Z', createdAt: '2026-01-10T10:00:00Z' },
    { id: 'ver-2', providerId: 'provider-3', type: 'empresa', documentUrl: '/docs/empresa-3.pdf', label: 'Certificado empresa', status: 'approved', verifiedAt: '2026-01-09T10:00:00Z', createdAt: '2026-01-08T10:00:00Z' },
    { id: 'ver-3', providerId: 'provider-3', type: 'certificado', documentUrl: '/docs/cert-electr-3.pdf', label: 'Certificado electricista', status: 'approved', verifiedAt: '2026-01-09T10:00:00Z', createdAt: '2026-01-08T10:00:00Z' },
    { id: 'ver-4', providerId: 'provider-5', type: 'autonomo', documentUrl: '/docs/autonomo-5.pdf', label: 'Alta autónomos', status: 'pending', createdAt: '2026-01-15T10:00:00Z' },
];

// ============================================
// Support Tickets
// ============================================
export const supportTickets: SupportTicket[] = [
    { id: 'ticket-1', userId: 'customer-1', userName: 'María García', subject: 'No puedo cancelar reserva', description: 'Intento cancelar mi reserva book-2 pero el botón no funciona', priority: 'medium', status: 'open', createdAt: '2026-02-21T12:00:00Z' },
    { id: 'ticket-2', userId: 'provider-4', userName: 'CristalArt Valencia', subject: 'Problema con cobro', description: 'No me ha llegado el pago del último proyecto completado', priority: 'high', status: 'in_progress', assignedTo: 'admin-1', createdAt: '2026-02-20T09:00:00Z' },
];
