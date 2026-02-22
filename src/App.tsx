import ProviderOnboarding from "./features/provider/ProviderOnboarding";
import { Routes, Route, Outlet } from 'react-router-dom';
import AppHeader from '@/components/layout/AppHeader';
import AppFooter from '@/components/layout/AppFooter';
import ProviderSidebar from '@/components/layout/ProviderSidebar';
import AdminSidebar from '@/components/layout/AdminSidebar';

// Marketplace pages (lazy would be ideal but we keep it simple for MVP)
import HomePage from '@/features/marketplace/HomePage';
import SearchResults from '@/features/marketplace/SearchResults';
import ProviderPage from '@/features/marketplace/ProviderPage';
import FeesPage from '@/features/marketplace/FeesPage';
import CheckoutPage from '@/features/marketplace/CheckoutPage';

// Auth
import LoginPage from '@/features/auth/LoginPage';
import RegisterPage from '@/features/auth/RegisterPage';

// Booking
import BookingFlow from '@/features/booking/BookingFlow';
import BookingConfirmation from '@/features/booking/BookingConfirmation';
import MyBookings from '@/features/booking/MyBookings';

// RFQ
import RFQForm from '@/features/rfq/RFQForm';
import QuoteComparator from '@/features/rfq/QuoteComparator';
import MyRFQs from '@/features/rfq/MyRFQs';
import MyOrders from '@/features/marketplace/MyOrders';

// Projects
import ProjectView from '@/features/projects/ProjectView';

// Provider
import ProviderDashboard from '@/features/provider/ProviderDashboard';
import ServiceManager from '@/features/provider/ServiceManager';
import CalendarView from '@/features/provider/CalendarView';
import RFQInbox from '@/features/provider/RFQInbox';
import ProviderPayments from '@/features/provider/ProviderPayments';
import ExportView from '@/features/provider/ExportView';
import ProductManager from '@/features/provider/ProductManager';
import OrderManager from '@/features/provider/OrderManager';

// Admin
import AdminDashboard from '@/features/admin/AdminDashboard';
import UserManagement from '@/features/admin/UserManagement';
import VerificationQueue from '@/features/admin/VerificationQueue';
import DisputeCenter from '@/features/admin/DisputeCenter';
import CategoryManager from '@/features/admin/CategoryManager';

// Messaging & Reviews
import MessagingView from '@/features/messaging/MessagingView';

function PublicLayout() {
    return (
        <div className="app-layout">
            <AppHeader />
            <main className="app-main">
                <Outlet />
            </main>
            <AppFooter />
        </div>
    );
}

function ProviderLayout() {
    return (
        <div className="app-layout">
            <AppHeader />
            <div className="layout-with-sidebar">
                <ProviderSidebar />
                <div className="sidebar-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

function AdminLayout() {
    return (
        <div className="app-layout">
            <AppHeader />
            <div className="layout-with-sidebar">
                <AdminSidebar />
                <div className="sidebar-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/provider/:slug" element={<ProviderPage />} />
                <Route path="/fees" element={<FeesPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/book/:providerId/:serviceId" element={<BookingFlow />} />
                <Route path="/booking-confirmed/:bookingId" element={<BookingConfirmation />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/rfq/:categorySlug" element={<RFQForm />} />
                <Route path="/rfq/:rfqId/quotes" element={<QuoteComparator />} />
                <Route path="/my-rfqs" element={<MyRFQs />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/project/:projectId" element={<ProjectView />} />
                <Route path="/messages" element={<MessagingView />} />
            </Route>

            <Route path="/provider" element={<ProviderLayout />}>
                <Route index element={<ProviderDashboard />} />
                <Route path="onboard" element={<ProviderOnboarding />} />
                <Route path="services" element={<ServiceManager />} />
                <Route path="catalog" element={<ProductManager />} />
                <Route path="orders" element={<OrderManager />} />
                <Route path="calendar" element={<CalendarView />} />
                <Route path="rfqs" element={<RFQInbox />} />
                <Route path="projects" element={<ProjectView />} />
                <Route path="payments" element={<ProviderPayments />} />
                <Route path="export" element={<ExportView />} />
            </Route>

            {/* Admin panel */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="verifications" element={<VerificationQueue />} />
                <Route path="disputes" element={<DisputeCenter />} />
                <Route path="tickets" element={<DisputeCenter />} />
                <Route path="categories" element={<CategoryManager />} />
            </Route>
        </Routes>
    );
}
