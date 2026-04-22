import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Filter, 
  ChevronRight, 
  Calendar, 
  Activity,
  MoreVertical,
  UserPlus
} from 'lucide-react';

export const DoctorPatients = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Patient Data
  const patients = [
    { id: 'PT-8829', name: 'John Doe', age: 28, lastVisit: '2025-10-12', status: 'Active', nextAppt: '2026-05-15', alerts: 1 },
    { id: 'PT-8830', name: 'Sarah Miller', age: 34, lastVisit: '2026-01-05', status: 'In Treatment', nextAppt: '2026-04-30', alerts: 0 },
    { id: 'PT-8831', name: 'Robert Wilson', age: 45, lastVisit: '2025-12-20', status: 'Completed', nextAppt: 'None', alerts: 0 },
    { id: 'PT-8832', name: 'Emily Chen', age: 22, lastVisit: '2026-03-15', status: 'Active', nextAppt: '2026-06-01', alerts: 2 },
  ];

  const handleViewRecord = (id) => {
    navigate(`${id}/record`);
  };

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">My Patients</h1>
          <p className="text-muted">Manage clinical records and patient engagement</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <UserPlus size={18} />
          <span>Register New Patient</span>
        </button>
      </div>

      {/* Control Bar */}
      <div className="d-flex gap-4 mb-6">
        <div className="d-flex align-center px-3 bg-surface rounded-md border w-full glass-morphism" style={{ maxWidth: '400px', backgroundColor: 'var(--color-surface)', height: '45px', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
          <Search size={18} className="text-muted mr-2" style={{ marginRight: '8px' }} />
          <input 
            type="text" 
            placeholder="Search by name, ID or phone..." 
            className="w-full"
            style={{ border: 'none', padding: 0 }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-secondary d-flex align-center gap-2 px-4 border rounded-md" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius-md)', height: '45px' }}>
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* Statistics Bar */}
      <div className="d-flex gap-4 mb-8">
        {[
          { label: 'Total Patients', value: '1,248', icon: <Users size={20} />, color: 'var(--color-primary)' },
          { label: 'Scheduled Today', value: '12', icon: <Calendar size={20} />, color: 'var(--color-success)' },
          { label: 'Treatment Alerts', value: '4', icon: <Activity size={20} />, color: 'var(--color-error)' },
        ].map((stat, idx) => (
          <div key={idx} className="flex-1 bg-white p-4 rounded-lg border d-flex align-center gap-4 shadow-sm" style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--color-border)' }}>
            <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: `${stat.color}15`, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</div>
              <div className="text-lg font-semibold">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-xl shadow-md border overflow-hidden" style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--color-border)' }}>
        <table className="w-full shadow-sm" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-background)', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>
              <th className="p-4 text-muted font-semibold" style={{ fontSize: '0.8rem' }}>PATIENT NAME</th>
              <th className="p-4 text-muted font-semibold" style={{ fontSize: '0.8rem' }}>PATIENT ID</th>
              <th className="p-4 text-muted font-semibold" style={{ fontSize: '0.8rem' }}>LAST VISIT</th>
              <th className="p-4 text-muted font-semibold" style={{ fontSize: '0.8rem' }}>STATUS</th>
              <th className="p-4 text-muted font-semibold" style={{ fontSize: '0.8rem' }}>NEXT APPOINTMENT</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="hover-highlight" style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color 0.2s' }}>
                <td className="p-4">
                  <div className="d-flex align-center gap-3">
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold">{patient.name}</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{patient.age} years old</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 font-mono" style={{ fontSize: '0.85rem' }}>{patient.id}</td>
                <td className="p-4 text-muted">{patient.lastVisit}</td>
                <td className="p-4">
                  <span className="badge-role" style={{ 
                    backgroundColor: patient.status === 'Active' ? '#C6F6D5' : patient.status === 'In Treatment' ? '#BEE3F8' : '#E2E8F0',
                    color: patient.status === 'Active' ? '#22543D' : patient.status === 'In Treatment' ? '#2A4365' : '#4A5568'
                  }}>
                    {patient.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="d-flex align-center gap-2">
                    <Calendar size={14} className="text-muted" />
                    <span style={{ fontSize: '0.85rem' }}>{patient.nextAppt}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="d-flex align-center gap-2">
                    <button 
                      onClick={() => handleViewRecord(patient.id)}
                      className="btn-primary" 
                      style={{ padding: '6px 12px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                    >
                      Medical Record
                    </button>
                    <button className="p-2 hover-bg-rounded text-muted">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .hover-highlight:hover {
          background-color: var(--color-background);
        }
        .hover-bg-rounded {
          border-radius: 50%;
          transition: background-color 0.2s;
        }
        .hover-bg-rounded:hover {
          background-color: #edf2f7;
        }
      `}} />
    </div>
  );
};
