"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripeWebhook = exports.createCheckoutSession = exports.createStripeConnectedAccount = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const stripe_1 = require("stripe");
admin.initializeApp();
// Initialize Stripe with a placeholder testing key if env is not set
const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_PLACEHOLDER_KEY';
const stripe = new stripe_1.default(stripeKey, {
    apiVersion: '2023-10-16' // Note: This is an older API version for broader compatibility
});
/**
 * Creates a Stripe Connected Account and returns an onboarding link.
 * Called by Providers when they want to receive payouts.
 */
exports.createStripeConnectedAccount = functions.https.onCall(async (data, context) => {
    // 1. Verify user is authenticated
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }
    const { uid } = context.auth;
    const { returnUrl, refreshUrl } = data;
    try {
        const db = admin.firestore();
        const providerRef = db.collection('providers').doc(uid);
        const providerDoc = await providerRef.get();
        if (!providerDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Provider profile not found.');
        }
        const providerData = providerDoc.data();
        let stripeAccountId = providerData?.stripeAccountId;
        // 2. Create the connected account if it doesn't exist
        if (!stripeAccountId) {
            const account = await stripe.accounts.create({
                type: 'standard',
                email: providerData?.email || context.auth.token.email,
            });
            stripeAccountId = account.id;
            // Save the ID to the provider doc
            await providerRef.update({ stripeAccountId });
        }
        // 3. Create an account link for onboarding
        const accountLink = await stripe.accountLinks.create({
            account: stripeAccountId,
            refresh_url: refreshUrl || 'http://localhost:5173/provider/settings?refresh=true',
            return_url: returnUrl || 'http://localhost:5173/provider/settings?success=true',
            type: 'account_onboarding',
        });
        return { url: accountLink.url };
    }
    catch (error) {
        console.error('Error creating Stripe connected account:', error);
        throw new functions.https.HttpsError('internal', error.message || 'Failed to create account link.');
    }
});
/**
 * Creates a Checkout Session for a customer booking a service.
 * Handles the platform fee split via Stripe Connect (Application Fees).
 */
exports.createCheckoutSession = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'Must be logged in to pay.');
    }
    const { bookingId, amount, currency = 'eur', successUrl, cancelUrl } = data;
    try {
        const db = admin.firestore();
        const bookingRef = db.collection('bookings').doc(bookingId);
        const bookingDoc = await bookingRef.get();
        if (!bookingDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Booking not found');
        }
        const booking = bookingDoc.data();
        const providerRef = db.collection('providers').doc(booking?.providerId);
        const providerDoc = await providerRef.get();
        if (!providerDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Provider not found');
        }
        const provider = providerDoc.data();
        const stripeAccountId = provider?.stripeAccountId;
        if (!stripeAccountId) {
            throw new functions.https.HttpsError('failed-precondition', 'Provider has not connected a Stripe account yet.');
        }
        // Calculate application fee (e.g., 10% platform commission)
        const applicationFeeAmount = Math.round(amount * 0.10);
        // Create the session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: currency,
                        product_data: {
                            name: `Service Booking: ${booking?.serviceId}`,
                            description: `Appointment on ${booking?.date} at ${booking?.time}`,
                        },
                        unit_amount: amount, // Amount in smallest currency unit (e.g., cents)
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: successUrl || 'http://localhost:5173/booking-success',
            cancel_url: cancelUrl || 'http://localhost:5173/booking-cancel',
            payment_intent_data: {
                application_fee_amount: applicationFeeAmount,
                transfer_data: {
                    destination: stripeAccountId,
                },
                metadata: {
                    bookingId,
                    customerId: context.auth.uid,
                    providerId: booking?.providerId
                }
            },
            client_reference_id: bookingId,
        });
        return { id: session.id, url: session.url };
    }
    catch (error) {
        console.error('Error creating checkout session:', error);
        throw new functions.https.HttpsError('internal', error.message || 'Failed to create checkout session.');
    }
});
/**
 * Webhook endpoint to listen for successful payments from Stripe.
 */
exports.stripeWebhook = functions.https.onRequest(async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_PLACEHOLDER_SECRET';
    let event;
    try {
        // Stripe requires the raw body to verify the signature
        event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret);
    }
    catch (err) {
        console.error('Webhook signature verification failed.', err.message);
        res.status(400).send(`Webhook Error: ${err.message}`);
        return;
    }
    // Handle the event
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const bookingId = session.client_reference_id;
        if (bookingId) {
            const db = admin.firestore();
            try {
                // Update booking status to paid
                await db.collection('bookings').doc(bookingId).update({
                    paymentStatus: 'paid',
                    stripeSessionId: session.id,
                    paymentCompleteAt: admin.firestore.FieldValue.serverTimestamp()
                });
                console.log(`Payment successful for booking: ${bookingId}`);
            }
            catch (err) {
                console.error('Error updating booking in Firestore:', err);
            }
        }
    }
    // Return a 200 response to acknowledge receipt of the event
    res.json({ received: true });
});
//# sourceMappingURL=index.js.map