import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LogOut, Bell } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';

export const DashboardLayout = ({ title, sidebarLinks }) => {
  const { user, logout } = useAuthStore();
  const { unreadCount } = useNotificationStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container d-flex h-full w-full">
      <aside className="sidebar">
         <div className="sidebar-header">
           <h2>Teeth Platform</h2>
           <span className="badge-role">{title}</span>
         </div>
         <nav className="sidebar-nav d-flex flex-column gap-2 mt-6">
           {sidebarLinks.map((link) => {
             const Icon = link.icon;
             const isActive = location.pathname === link.path || location.pathname.startsWith(`${link.path}/`);
             
             return (
               <Link 
                 key={link.path} 
                 to={link.path} 
                 className={`sidebar-link d-flex align-center gap-3 ${isActive ? 'active' : ''}`}
               >
                 <Icon size={20}/>
                 <span>{link.label}</span>
               </Link>
             )
           })}
         </nav>
      </aside>

      <main className="main-content">
        <header className="topbar d-flex justify-between align-center mb-6">
            <div className="font-semibold text-lg">Welcome, Dr. {user?.name}</div>
            <div className="d-flex align-center gap-4">
                <div className="notification-bell">
                    <Bell size={20} className="text-muted" />
                    {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                </div>
                <button onClick={handleLogout} className="logout-btn d-flex align-center gap-2">
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </header>

        <div className="page-content">
             <Outlet />
        </div>
      </main>
    </div>
  )
}
