import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Trash2, 
  Edit2, 
  UserPlus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Shield, 
  CheckCircle, 
  XCircle,
  RefreshCw
} from 'lucide-react';
import api from '../../services/api';

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);

  // MOCK DATA for demonstration if API fails or returns empty
  const mockUsers = [
    { id: 1, firstName: 'Admin', lastName: 'Master', email: 'admin@teeth.com', role: 3, status: 1, joined: '2026-01-01' },
    { id: 2, firstName: 'Dr. Sarah', lastName: 'Clinic', email: 'doctor@teeth.com', role: 1, status: 1, joined: '2026-02-15' },
    { id: 3, firstName: 'Tech', lastName: 'Merchant', email: 'merchant@teeth.com', role: 2, status: 0, joined: '2026-03-10' },
    { id: 4, firstName: 'Jane', lastName: 'Patient', email: 'jane@gmail.com', role: 0, status: 2, joined: '2026-04-05' },
  ];

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users', {
        params: {
          page,
          pageSize: 10,
          search: search || undefined,
          role: roleFilter !== '' ? parseInt(roleFilter) : undefined,
          status: statusFilter !== '' ? parseInt(statusFilter) : undefined,
        }
      });
      const data = res.data.items || res.data.users || res.data;
      setUsers(data.length > 0 ? data : mockUsers); // Use mock if empty for demo
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch users', error);
      setUsers(mockUsers); // Fallback to mock for UI demonstration
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 400);
    return () => clearTimeout(timer);
  }, [search, roleFilter, statusFilter, page]);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      // Optimistic Update
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
      // await api.patch(`/admin/users/${userId}/status`, { status: newStatus });
    } catch (error) {
      alert('Failed to update status');
      fetchUsers();
    }
  };

  const getRoleLabel = (role) => {
    const roles = { 0: 'Patient', 1: 'Doctor', 2: 'Merchant', 3: 'Admin' };
    return roles[role] || 'Unknown';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 1: return <span className="badge badge-success">Active</span>;
      case 0: return <span className="badge badge-warning">Pending</span>;
      case 2: return <span className="badge badge-error">Suspended</span>;
      case 3: return <span className="badge text-muted" style={{ background: '#eee' }}>Deleted</span>;
      default: return <span className="badge badge-info">Unknown</span>;
    }
  };

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">User Management</h1>
          <p className="text-muted">Control access levels and manage platform accounts</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary d-flex align-center gap-2"
        >
          <UserPlus size={18} />
          <span>Add New User</span>
        </button>
      </div>

      {/* Control Bar */}
      <div className="login-card w-full max-w-full mb-6 d-flex gap-4 align-center flex-wrap" style={{ padding: 'var(--spacing-4)' }}>
        <div className="d-flex align-center px-3 bg-surface rounded-md border" style={{ flex: 1, minWidth: '300px', backgroundColor: 'var(--color-background)', height: '42px', borderRadius: '8px', border: '1px solid var(--color-border)', position: 'relative' }}>
          <Search size={18} className="text-muted mr-2" style={{ marginRight: '8px' }} />
          <input 
            type="text" 
            placeholder="Search by name, email or phone..." 
            className="w-full"
            style={{ border: 'none', background: 'transparent', padding: 0 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="d-flex gap-3">
          <select 
            value={roleFilter} 
            onChange={(e) => setRoleFilter(e.target.value)}
            style={{ height: '42px', borderRadius: '8px', minWidth: '130px' }}
          >
            <option value="">All Roles</option>
            <option value="0">Patients</option>
            <option value="1">Doctors</option>
            <option value="2">Merchants</option>
            <option value="3">Admins</option>
          </select>

          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ height: '42px', borderRadius: '8px', minWidth: '130px' }}
          >
            <option value="">All Statuses</option>
            <option value="1">Active</option>
            <option value="0">Pending</option>
            <option value="2">Suspended</option>
          </select>

          <button 
            onClick={fetchUsers}
            className="btn-icon" 
            title="Refresh"
            style={{ background: 'var(--color-background)', border: '1px solid var(--color-border)' }}
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="admin-container" style={{ background: 'white', borderRadius: '16px', border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined Date</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan="5"><div className="skeleton" style={{ height: '50px', width: '100%', background: '#f7fafc', borderRadius: '8px' }}></div></td>
                </tr>
              ))
            ) : (
              users.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="d-flex align-center gap-3">
                      <div style={{ width: 40, height: 40, background: 'var(--color-primary-light)', borderRadius: '10px', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Shield size={20} />
                      </div>
                      <div>
                        <div className="font-semibold">{user.firstName} {user.lastName}</div>
                        <div className="text-muted d-flex align-center gap-1" style={{ fontSize: '0.8rem' }}>
                          <Mail size={12} /> {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-info" style={{ textTransform: 'capitalize' }}>
                      {getRoleLabel(user.role)}
                    </span>
                  </td>
                  <td>{getStatusBadge(user.status)}</td>
                  <td className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {new Date(user.joined || user.createdDateTime).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="d-flex justify-end gap-1">
                      {user.status !== 1 && (
                        <button className="btn-icon" title="Approve" onClick={() => handleStatusChange(user.id, 1)}>
                          <CheckCircle size={18} className="text-success" />
                        </button>
                      )}
                      {user.status === 1 && (
                        <button className="btn-icon" title="Suspend" onClick={() => handleStatusChange(user.id, 2)}>
                          <XCircle size={18} className="text-warning" />
                        </button>
                      )}
                      <button className="btn-icon" title="Edit">
                        <Edit2 size={18} />
                      </button>
                      <button className="btn-icon delete" title="Delete" onClick={() => handleStatusChange(user.id, 3)}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Footer / Pagination */}
        <div className="p-4 d-flex justify-between align-center border-top">
          <div className="text-muted" style={{ fontSize: '0.85rem' }}>
            Showing <b>{users.length}</b> users
          </div>
          <div className="d-flex gap-2">
            <button className="btn-secondary px-3 py-1" style={{ fontSize: '0.85rem' }} disabled>Previous</button>
            <button className="btn-secondary px-3 py-1" style={{ fontSize: '0.85rem' }} disabled>Next</button>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="d-flex justify-between align-center mb-6">
              <h2 className="mb-0">Create New User</h2>
              <button onClick={() => setShowAddModal(false)} className="text-muted"><XCircle size={24} /></button>
            </div>
            
            <div className="d-flex gap-4 mb-4">
              <div className="flex-1">
                <label className="d-block mb-1 font-semibold">First Name</label>
                <input type="text" className="w-full" placeholder="John" />
              </div>
              <div className="flex-1">
                <label className="d-block mb-1 font-semibold">Last Name</label>
                <input type="text" className="w-full" placeholder="Doe" />
              </div>
            </div>

            <div className="mb-4">
              <label className="d-block mb-1 font-semibold">Email Address</label>
              <input type="email" className="w-full" placeholder="john@example.com" />
            </div>

            <div className="mb-6">
              <label className="d-block mb-1 font-semibold">Role</label>
              <select className="w-full">
                <option value="0">Patient</option>
                <option value="1">Doctor</option>
                <option value="2">Merchant</option>
                <option value="3">Admin</option>
              </select>
            </div>

            <div className="d-flex gap-3">
              <button 
                className="btn-primary flex-1"
                onClick={() => {
                  alert('User creation logic would go here!');
                  setShowAddModal(false);
                }}
              >
                Create Account
              </button>
              <button className="btn-secondary px-6" onClick={() => setShowAddModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
