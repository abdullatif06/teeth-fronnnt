import { DashboardLayout } from './DashboardLayout';
import { LayoutDashboard, Package, ShoppingCart, Store, CheckCircle } from 'lucide-react';

export const MerchantLayout = () => {
    const links = [
        { path: '/merchant', label: 'Overview', icon: LayoutDashboard },
        { path: '/merchant/products', label: 'Products', icon: Package },
        { path: '/merchant/orders', label: 'Orders', icon: ShoppingCart },
        { path: '/merchant/store-profile', label: 'Store Profile', icon: Store },
        { path: '/merchant/verification', label: 'Verification', icon: CheckCircle },
    ];

    return <DashboardLayout title="Merchant" sidebarLinks={links} />;
}
