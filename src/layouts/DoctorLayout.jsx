import { DashboardLayout } from './DashboardLayout';
import { LayoutDashboard, Calendar, Users, ClipboardList, CheckCircle } from 'lucide-react';

export const DoctorLayout = () => {
    const links = [
        { path: '/doctor', label: 'Overview', icon: LayoutDashboard },
        { path: '/doctor/appointments', label: 'My Schedule', icon: Calendar },
        { path: '/doctor/patients', label: 'My Patients', icon: Users },

        { path: '/doctor/verification', label: 'Verification', icon: CheckCircle },
    ];

    return <DashboardLayout title="Doctor" sidebarLinks={links} />;
}
