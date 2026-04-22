import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Stethoscope, 
  CheckCircle, 
  XCircle, 
  MoreVertical,
  Search,
  Plus,
  ArrowRight,
  Bell,
  AlertTriangle,
  History
} from 'lucide-react';

export const AdminAppointments = () => {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeFilter, setActiveFilter] = useState('upcoming');

  const appointments = [
    {
      id: 'APT-99201',
      patient: 'Ahmad Mustafa',
      doctor: 'Dr. Sarah Ahmed',
      service: 'Wisdom Tooth Extraction',
      date: '2026-04-23',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'Surgery',
      notes: 'Patient reports severe pain in lower right molar.',
      amount: '$250.00'
    },
    {
      id: 'APT-99202',
      patient: 'Laila Hassan',
      doctor: 'Dr. John Smith',
      service: 'Invisalign Consultation',
      date: '2026-04-23',
      time: '11:30 AM',
      status: 'pending',
      type: 'Consultation',
      notes: 'New patient inquiry for cosmetic treatment.',
      amount: '$50.00'
    },
    {
      id: 'APT-99203',
      patient: 'Zaid Al-Ali',
      doctor: 'Dr. Sarah Ahmed',
      service: 'Regular Cleaning',
      date: '2026-04-23',
      time: '02:00 PM',
      status: 'confirmed',
      type: 'Hygiene',
      notes: 'Regular 6-month checkup.',
      amount: '$80.00'
    }
  ];

  const getStatusBadge = (status) => {
    const styles = {
      confirmed: { bg: '#F0FDF4', color: '#166534', border: '#DCFCE7' },
      pending: { bg: '#FFFBEB', color: '#92400E', border: '#FEF3C7' },
      cancelled: { bg: '#FEF2F2', color: '#991B1B', border: '#FEE2E2' },
      completed: { bg: '#EFF6FF', color: '#1E40AF', border: '#DBEAFE' }
    };
    const style = styles[status] || styles.pending;
    return (
      <span style={{ 
        backgroundColor: style.bg, 
        color: style.color, 
        border: `1px solid ${style.border}`,
        padding: '2px 10px',
        borderRadius: '20px',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'capitalize'
      }}>
        {status}
      </span>
    );
  };

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Clinical Scheduling</h1>
          <p className="text-muted">Manage patient bookings and doctor availability</p>
        </div>
        <div className="d-flex gap-3">
          <button className="btn-secondary d-flex align-center gap-2">
            <Calendar size={18} />
            <span>Calendar View</span>
          </button>
          <button className="btn-primary d-flex align-center gap-2">
            <Plus size={18} />
            <span>New Booking</span>
          </button>
        </div>
      </div>

      {/* Appointment Pulse */}
      <div className="record-grid grid-4 mb-8">
        {[
          { label: 'Total Today', value: '24', icon: <Calendar />, color: 'primary' },
          { label: 'Pending Info', value: '5', icon: <Bell />, color: 'warning' },
          { label: 'Confirmed', value: '16', icon: <CheckCircle />, color: 'success' },
          { label: 'New Patients', value: '8', icon: <User />, color: 'info' },
        ].map((stat, i) => (
          <div key={i} className="glass-morphism p-5 rounded-2xl border shadow-sm">
            <div className={`text-${stat.color} mb-2`}>{stat.icon}</div>
            <div className="h3 font-bold m-0">{stat.value}</div>
            <div className="text-muted small font-semibold uppercase">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="record-grid" style={{ gridTemplateColumns: '1fr 400px' }}>
        {/* Main Timeline */}
        <div className="d-flex flex-column gap-4">
          <div className="d-flex justify-between align-center px-4 py-2 bg-surface rounded-xl border">
            <div className="d-flex gap-4">
              {['upcoming', 'completed', 'cancelled', 'all'].map(t => (
                <button 
                  key={t}
                  onClick={() => setActiveFilter(t)}
                  className={`small font-bold capitalize transition-all ${activeFilter === t ? 'text-primary' : 'text-muted hover-text-dark'}`}
                  style={{ borderBottom: activeFilter === t ? '2px solid var(--color-primary)' : '2px solid transparent', paddingBottom: '4px' }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="d-flex align-center gap-2">
              <Search size={14} className="text-muted" />
              <input type="text" placeholder="Patient/Doctor..." className="small border-none bg-transparent" />
            </div>
          </div>

          <div className="d-flex flex-column gap-3">
            {appointments.map(apt => (
              <div 
                key={apt.id} 
                onClick={() => setSelectedBooking(apt)}
                className={`glass-morphism p-5 rounded-2xl border cursor-pointer transition-all hover-translate-y-1 ${selectedBooking?.id === apt.id ? 'border-primary ring-2 ring-primary-light' : ''}`}
                style={{ backgroundColor: 'white' }}
              >
                <div className="d-flex justify-between align-center">
                  <div className="d-flex align-center gap-4">
                    <div className="text-center p-2 px-3 bg-background rounded-xl border">
                      <div className="font-bold text-primary">{apt.time.split(' ')[0]}</div>
                      <div className="small text-muted">{apt.time.split(' ')[1]}</div>
                    </div>
                    <div className="vr" style={{ width: '1px', height: '40px', background: 'var(--color-border)' }}></div>
                    <div>
                      <div className="font-bold h4 m-0">{apt.patient}</div>
                      <div className="d-flex align-center gap-1 text-muted small">
                        <Stethoscope size={12} /> {apt.doctor}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-center gap-6">
                    <div className="text-right">
                      <div className="font-semibold text-sm">{apt.service}</div>
                      <div className="text-muted x-small">{apt.type}</div>
                    </div>
                    <div>{getStatusBadge(apt.status)}</div>
                    <MoreVertical size={18} className="text-muted" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Sidebar */}
        <div className="glass-morphism rounded-2xl p-8 border bg-white shadow-xl h-fit sticky-top">
          {selectedBooking ? (
            <div className="animate-fade-in">
              <div className="d-flex justify-between mb-8">
                <span className="badge badge-primary">{selectedBooking.id}</span>
                <span className="text-muted small font-bold d-flex align-center gap-1">
                  <History size={14} /> View History
                </span>
              </div>

              <div className="text-center mb-8">
                <div className="p-4 rounded-full bg-surface d-inline-block mb-4">
                  <User size={48} className="text-primary" />
                </div>
                <h3>{selectedBooking.patient}</h3>
                <p className="text-muted">{selectedBooking.service}</p>
              </div>

              <div className="bg-background rounded-xl p-5 mb-8" style={{ background: 'var(--color-background)' }}>
                <div className="d-flex flex-column gap-4">
                  <div className="d-flex align-center gap-3">
                    <Clock size={16} className="text-muted" />
                    <div>
                      <div className="small text-muted">Time Slot</div>
                      <div className="font-bold">{selectedBooking.date} • {selectedBooking.time}</div>
                    </div>
                  </div>
                  <div className="d-flex align-center gap-3">
                    <MapPin size={16} className="text-muted" />
                    <div>
                      <div className="small text-muted">Clinic Branch</div>
                      <div className="font-bold">Main City Center Dental</div>
                    </div>
                  </div>
                </div>
              </div>

              <h5 className="text-muted uppercase small mb-3">Clinical Notes</h5>
              <p className="p-4 bg-surface rounded-xl border small text-muted mb-8 italic">
                "{selectedBooking.notes}"
              </p>

              <div className="d-flex flex-column gap-3">
                <button className="btn-primary w-full py-3 d-flex align-center justify-center gap-2">
                  <CheckCircle size={18} />
                  <span>Confirm Appointment</span>
                </button>
                <div className="d-flex gap-2">
                  <button className="btn-secondary flex-1 d-flex align-center justify-center gap-2">
                    <Calendar size={18} />
                    <span>Reschedule</span>
                  </button>
                  <button className="btn-secondary flex-1 border-danger text-danger d-flex align-center justify-center gap-2" style={{ border: '1px solid #fed7d7', color: '#e53e3e' }}>
                    <XCircle size={18} />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full d-flex flex-column align-center justify-center text-center py-20">
              <Calendar size={64} className="text-muted mb-4" style={{ opacity: 0.2 }} />
              <h3 className="text-muted">No Selection</h3>
              <p className="text-muted mx-auto" style={{ maxWidth: '240px' }}>Select an appointment from the timeline to manage clinical details and confirmation.</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .h4 { font-size: 1.1rem; }
        .x-small { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
        .small { font-size: 0.85rem; }
        .hover-translate-y-1:hover { transform: translateY(-2px); border-color: var(--color-primary); }
        .sticky-top { position: sticky; top: 20px; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .border-danger { border-color: #feb2b2; }
        .text-danger { color: #e53e3e; }
      `}} />
    </div>
  );
};
