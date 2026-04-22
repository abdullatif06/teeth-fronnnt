import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { ProtectedRoute } from './router/ProtectedRoute';
import { Login } from './pages/auth/Login';
import { AdminLayout } from './layouts/AdminLayout';
import { DoctorLayout } from './layouts/DoctorLayout';
import { MerchantLayout } from './layouts/MerchantLayout';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminUsers } from './pages/admin/AdminUsers';
import { DoctorVerifications } from './pages/admin/DoctorVerifications';
import { MerchantVerifications } from './pages/admin/MerchantVerifications';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminAppointments } from './pages/admin/AdminAppointments';
import { AdminReviews } from './pages/admin/AdminReviews';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminStore } from './pages/admin/AdminStore';
import { AdminNotifications } from './pages/admin/AdminNotifications';

import { DoctorOverview } from './pages/doctor/DoctorOverview';
import { DoctorAppointments } from './pages/doctor/DoctorAppointments';
import { DoctorPatients } from './pages/doctor/DoctorPatients';
import { PatientDentalRecord } from './pages/doctor/PatientDentalRecord';
import { DoctorVerification } from './pages/doctor/DoctorVerification';

import { MerchantOverview } from './pages/merchant/MerchantOverview';
import { MerchantProducts } from './pages/merchant/MerchantProducts';
import { MerchantOrders } from './pages/merchant/MerchantOrders';
import { StoreProfile } from './pages/merchant/StoreProfile';
import { MerchantVerification } from './pages/merchant/MerchantVerification';

import { NotificationSettings } from './pages/settings/NotificationSettings';

function App() {
  const { initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="doctor-verifications" element={<DoctorVerifications />} />
            <Route path="merchant-verifications" element={<MerchantVerifications />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="store" element={<AdminStore />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="settings/notifications" element={<NotificationSettings />} />
          </Route>
        </Route>

        {/* Doctor Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Doctor']} />}>
          <Route path="/doctor" element={<DoctorLayout />}>
            <Route index element={<DoctorOverview />} />
            <Route path="appointments" element={<DoctorAppointments />} />
            <Route path="patients" element={<DoctorPatients />} />
            <Route path="patients/:id/record" element={<PatientDentalRecord />} />
            <Route path="verification" element={<DoctorVerification />} />
            <Route path="settings/notifications" element={<NotificationSettings />} />
          </Route>
        </Route>

        {/* Merchant Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Merchant']} />}>
          <Route path="/merchant" element={<MerchantLayout />}>
            <Route index element={<MerchantOverview />} />
            <Route path="products" element={<MerchantProducts />} />
            <Route path="orders" element={<MerchantOrders />} />
            <Route path="store-profile" element={<StoreProfile />} />
            <Route path="verification" element={<MerchantVerification />} />
            <Route path="settings/notifications" element={<NotificationSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
