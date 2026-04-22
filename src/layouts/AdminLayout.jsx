import { DashboardLayout } from './DashboardLayout';
import { LayoutDashboard, Users, FileCheck, ShoppingCart, Calendar, MessageSquare, CreditCard, Settings, Stethoscope, Store } from 'lucide-react';

export const AdminLayout = () => {
    const links = [
        { path: '/admin', label: 'Overview', icon: LayoutDashboard },
        { path: '/admin/users', label: 'Users', icon: Users },
        { path: '/admin/doctor-verifications', label: 'Doctor Verification', icon: Stethoscope },
        { path: '/admin/merchant-verifications', label: 'Merchant Verification', icon: Store },
        { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
        { path: '/admin/appointments', label: 'Appointments', icon: Calendar },
        { path: '/admin/reviews', label: 'Reviews', icon: MessageSquare },
        { path: '/admin/payments', label: 'Payments', icon: CreditCard },
        { path: '/admin/store', label: 'B2C Store', icon: Settings },
        { path: '/admin/notifications', label: 'Notifications', icon: MessageSquare },
    ];

    return <DashboardLayout title="Admin" sidebarLinks={links} />;
}
