/**
 * Seed Firestore with initial demo data.
 * Run: npx tsx scripts/seed.ts
 * Requires: GOOGLE_APPLICATION_CREDENTIALS env var pointing to a service account key,
 *           OR run after `firebase login` with firebase-admin auto-discovery.
 *
 * Alternative: run from the browser console using the Firebase Web SDK.
 */

import { initializeApp, cert, type ServiceAccount } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// Load service account key or use application default credentials
const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
if (serviceAccountPath) {
    const sa = JSON.parse(readFileSync(resolve(serviceAccountPath), 'utf-8')) as ServiceAccount;
    initializeApp({ credential: cert(sa) });
} else {
    initializeApp({ projectId: 'services-486810' });
}

const db = getFirestore();

// ============================================
// Seed data (from mockData.ts)
// ============================================

const categories = [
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

const providers = [
    {
        uid: 'provider-1', businessName: 'Estilo Carlos', slug: 'estilo-carlos',
        description: 'Barbería moderna en el corazón de Madrid. Más de 10 años de experiencia.',
        shortDescription: 'Barbería premium en Madrid', category: 'barberia', categoryType: 'A',
        location: { address: 'Calle Gran Vía 42', city: 'Madrid', province: 'Madrid', postalCode: '28013', lat: 40.42, lng: -3.70 },
        phone: '+34 623 456 789', email: 'carlos@estilocarlos.es', verified: true,
        verificationBadges: ['autonomo', 'seguro_rc'], rating: 4.8, reviewCount: 127, gallery: [],
        settings: { cancellationPolicy: { freeCancelHours: 24, penaltyPercent: 50, description: 'Cancelación gratuita hasta 24h antes.' }, depositPercent: 20, advanceBookingDays: 30, autoAcceptBookings: true },
        schedule: { monday: { open: '09:00', close: '20:00', closed: false }, tuesday: { open: '09:00', close: '20:00', closed: false }, wednesday: { open: '09:00', close: '20:00', closed: false }, thursday: { open: '09:00', close: '20:00', closed: false }, friday: { open: '09:00', close: '21:00', closed: false }, saturday: { open: '10:00', close: '15:00', closed: false }, sunday: { open: '', close: '', closed: true } },
    },
    {
        uid: 'provider-2', businessName: 'Nails by Ana', slug: 'nails-by-ana',
        description: 'Centro de estética especializado en nail art y tratamientos de belleza.',
        shortDescription: 'Nail art y estética en Barcelona', category: 'unas-estetica', categoryType: 'A',
        location: { address: 'Passeig de Gràcia 85', city: 'Barcelona', province: 'Barcelona', postalCode: '08008', lat: 41.39, lng: 2.16 },
        phone: '+34 634 567 890', email: 'ana@nailsbyana.es', verified: true,
        verificationBadges: ['autonomo'], rating: 4.9, reviewCount: 89, gallery: [],
        settings: { cancellationPolicy: { freeCancelHours: 12, penaltyPercent: 100, description: 'Cancelación gratuita hasta 12h antes.' }, depositPercent: 30, advanceBookingDays: 14, autoAcceptBookings: true },
        schedule: { monday: { open: '10:00', close: '19:00', closed: false }, tuesday: { open: '10:00', close: '19:00', closed: false }, wednesday: { open: '10:00', close: '19:00', closed: false }, thursday: { open: '10:00', close: '19:00', closed: false }, friday: { open: '10:00', close: '19:00', closed: false }, saturday: { open: '10:00', close: '14:00', closed: false }, sunday: { open: '', close: '', closed: true } },
    },
    {
        uid: 'provider-3', businessName: 'ElectroFix Madrid', slug: 'electrofix-madrid',
        description: 'Servicio de electricidad profesional. Instalaciones y certificados.',
        shortDescription: 'Electricistas certificados en Madrid', category: 'electricistas', categoryType: 'B',
        location: { address: 'Calle Alcalá 120', city: 'Madrid', province: 'Madrid', postalCode: '28009', lat: 40.42, lng: -3.67 },
        phone: '+34 645 678 901', email: 'info@electrofixmadrid.es', verified: true,
        verificationBadges: ['empresa', 'seguro_rc', 'certificado'], rating: 4.7, reviewCount: 64, gallery: [],
        settings: { cancellationPolicy: { freeCancelHours: 48, penaltyPercent: 0, description: 'Cancelación gratuita hasta 48h antes.' }, depositPercent: 30, advanceBookingDays: 60, autoAcceptBookings: false },
        schedule: { monday: { open: '08:00', close: '18:00', closed: false }, tuesday: { open: '08:00', close: '18:00', closed: false }, wednesday: { open: '08:00', close: '18:00', closed: false }, thursday: { open: '08:00', close: '18:00', closed: false }, friday: { open: '08:00', close: '15:00', closed: false }, saturday: { open: '', close: '', closed: true }, sunday: { open: '', close: '', closed: true } },
    },
];

const services = [
    { id: 'srv-1', providerId: 'provider-1', name: 'Corte clásico', description: 'Corte de pelo masculino con lavado y secado', category: 'barberia', duration: 30, price: 18, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true },
    { id: 'srv-2', providerId: 'provider-1', name: 'Corte + Barba', description: 'Corte de pelo y arreglo de barba completo', category: 'barberia', duration: 45, price: 28, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 20, active: true },
    { id: 'srv-3', providerId: 'provider-1', name: 'Afeitado clásico', description: 'Afeitado con navaja, toalla caliente y after shave', category: 'barberia', duration: 30, price: 15, currency: 'EUR', requiresQuote: false, depositRequired: false, depositPercent: 0, active: true },
    { id: 'srv-4', providerId: 'provider-2', name: 'Manicura semipermanente', description: 'Esmaltado semipermanente con diseño básico', category: 'unas-estetica', duration: 60, price: 35, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 30, active: true },
    { id: 'srv-5', providerId: 'provider-2', name: 'Pedicura spa', description: 'Pedicura completa con tratamiento hidratante y masaje', category: 'unas-estetica', duration: 75, price: 45, currency: 'EUR', requiresQuote: false, depositRequired: true, depositPercent: 30, active: true },
    { id: 'srv-7', providerId: 'provider-3', name: 'Instalación eléctrica vivienda', description: 'Instalación completa o parcial de cableado eléctrico', category: 'electricistas', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: true, depositPercent: 30, active: true },
    { id: 'srv-8', providerId: 'provider-3', name: 'Boletín eléctrico (CIE)', description: 'Certificado de instalación eléctrica oficial', category: 'electricistas', duration: 0, price: 0, currency: 'EUR', requiresQuote: true, depositRequired: false, depositPercent: 0, active: true },
];

const reviews = [
    { id: 'rev-1', providerId: 'provider-1', entityType: 'booking', entityId: 'book-old-1', authorId: 'user-x1', authorName: 'Laura M.', rating: 5, text: 'Carlos es un artista. El mejor corte que me han hecho nunca.', verified: true },
    { id: 'rev-2', providerId: 'provider-1', entityType: 'booking', entityId: 'book-old-2', authorId: 'user-x2', authorName: 'Juan P.', rating: 5, text: 'Llevo 2 años viniendo. Siempre salgo contento.', verified: true },
    { id: 'rev-3', providerId: 'provider-2', entityType: 'booking', entityId: 'book-old-4', authorId: 'user-x4', authorName: 'Sofía L.', rating: 5, text: '¡Increíble! El nail art de Ana es una pasada.', verified: true },
    { id: 'rev-4', providerId: 'provider-3', entityType: 'project', entityId: 'proj-old-1', authorId: 'user-x5', authorName: 'Antonio G.', rating: 5, text: 'Profesionales de verdad.', verified: true },
];

async function seed() {
    console.log('🌱 Seeding Firestore...\n');

    // Categories
    console.log('📁 Seeding categories...');
    for (const cat of categories) {
        await db.collection('categories').doc(cat.id).set({ ...cat, createdAt: new Date() });
    }
    console.log(`  ✅ ${categories.length} categories\n`);

    // Providers
    console.log('🏪 Seeding providers...');
    for (const prov of providers) {
        await db.collection('providers').doc(prov.uid).set({ ...prov, createdAt: new Date() });
    }
    console.log(`  ✅ ${providers.length} providers\n`);

    // Services
    console.log('🔧 Seeding services...');
    for (const srv of services) {
        await db.collection('services').doc(srv.id).set({ ...srv, createdAt: new Date() });
    }
    console.log(`  ✅ ${services.length} services\n`);

    // Reviews
    console.log('⭐ Seeding reviews...');
    for (const rev of reviews) {
        await db.collection('reviews').doc(rev.id).set({ ...rev, createdAt: new Date() });
    }
    console.log(`  ✅ ${reviews.length} reviews\n`);

    console.log('🎉 Seeding complete!');
    process.exit(0);
}

seed().catch((err) => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
