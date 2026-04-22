import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock3,
  Stethoscope,
  MapPin,
  ClipboardList
} from 'lucide-react';

export const DoctorAppointments = () => {
    const [selectedDate, setSelectedDate] = useState('2026-04-23');

    const appointments = [
        { id: 1, patient: 'Ahmad Mustafa', time: '09:00 AM', duration: '30 min', type: 'Surgery', status: 'Confirmed', recordId: 'REC-992' },
        { id: 2, patient: 'Laila Hassan', time: '10:30 AM', duration: '45 min', type: 'Consultation', status: 'Pending', recordId: 'REC-124' },
        { id: 3, patient: 'Zaid Al-Ali', time: '12:00 PM', duration: '30 min', type: 'Cleaning', status: 'Confirmed', recordId: 'REC-338' },
        { id: 4, patient: 'Noor Salem', time: '02:30 PM', duration: '60 min', type: 'Root Canal', status: 'Completed', recordId: 'REC-221' },
    ];

    return (
        <div className="w-full">
            <div className="d-flex justify-between align-center mb-8">
                <div>
                  <h1 className="mb-1 text-dark">Appointment Schedule</h1>
                  <p className="text-muted">Review and manage your daily clinical bookings</p>
                </div>
                <div className="d-flex gap-3">
                  <button className="btn-secondary d-flex align-center gap-2">
                    <Calendar size={18} />
                    <span>Monthly View</span>
                  </button>
                  <button className="btn-primary d-flex align-center gap-2">
                    <ClipboardList size={18} />
                    <span>Daily Logs</span>
                  </button>
                </div>
            </div>

            <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) 350px' }}>
                <div className="d-flex flex-column gap-6">
                    {/* Toolbar */}
                    <div className="glass-morphism p-4 rounded-2xl border bg-white d-flex justify-between align-center px-6">
                        <div className="d-flex align-center gap-4">
                            <button className="p-2 rounded-lg border bg-surface hover-bg-light border-none"><ChevronLeft size={18} /></button>
                            <div className="font-bold h4 m-0">Thursday, April 23, 2026</div>
                            <button className="p-2 rounded-lg border bg-surface hover-bg-light border-none"><ChevronRight size={18} /></button>
                        </div>
                        <div className="d-flex align-center gap-2 px-4 bg-background rounded-xl border" style={{ width: '280px', height: '42px' }}>
                            <Search size={16} className="text-muted mr-2" />
                            <input type="text" placeholder="Filter by patient name..." className="small border-none bg-transparent w-full" />
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="d-flex flex-column gap-4">
                        {appointments.map(apt => (
                            <div key={apt.id} className="glass-morphism p-5 rounded-2xl border bg-white shadow-sm d-flex justify-between align-center hover-translate-y-1 transition-all">
                                <div className="d-flex align-center gap-6">
                                    <div className="text-center" style={{ minWidth: '90px' }}>
                                        <div className="h3 font-bold text-primary m-0">{apt.time.split(' ')[0]}</div>
                                        <div className="small text-muted font-bold">{apt.time.split(' ')[1]}</div>
                                    </div>
                                    <div className="vr" style={{ width: '1px', height: '50px', background: 'var(--color-border)' }}></div>
                                    <div>
                                        <div className="font-bold h4 text-dark mb-1">{apt.patient}</div>
                                        <div className="d-flex align-center gap-3">
                                            <span className="badge badge-primary">{apt.type}</span>
                                            <span className="text-muted small d-flex align-center gap-1">
                                                <Clock3 size={14} /> {apt.duration} session
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex align-center gap-8">
                                    <div className="text-right">
                                        <div className={`font-bold small mb-1 ${apt.status === 'Confirmed' ? 'text-success' : apt.status === 'Pending' ? 'text-warning' : 'text-primary'}`}>
                                            {apt.status}
                                        </div>
                                        <div className="text-muted x-small">ID: {apt.recordId}</div>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="btn-icon-sm text-success hover-bg-light"><CheckCircle size={20} /></button>
                                        <button className="btn-icon-sm text-error hover-bg-light"><XCircle size={20} /></button>
                                        <button className="btn-icon-sm text-muted hover-bg-light"><MoreVertical size={20} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Patient History Sidebar */}
                <div className="glass-morphism rounded-3xl p-8 border bg-white shadow-xl h-fit sticky-top">
                    <div className="text-center mb-8">
                        <div className="p-5 rounded-full bg-surface border d-inline-block mb-4 shadow-sm">
                            <User size={48} className="text-primary" />
                        </div>
                        <h3 className="mb-1">Clinical Insight</h3>
                        <p className="text-muted small">Daily distribution of patient types</p>
                    </div>

                    <div className="d-flex flex-column gap-6 mb-8">
                        {[
                          { label: 'Surgeries', value: 3, color: 'primary' },
                          { label: 'Consultations', value: 2, color: 'info' },
                          { label: 'Cleanings', value: 3, color: 'success' },
                        ].map((item, i) => (
                          <div key={i}>
                             <div className="d-flex justify-between small font-bold mb-2">
                                <span className="text-muted">{item.label}</span>
                                <span className="text-dark">{item.value}/8</span>
                             </div>
                             <div className="w-full bg-background rounded-full h-2">
                                <div className={`bg-${item.color} h-full rounded-full`} style={{ width: `${(item.value / 8) * 100}%` }}></div>
                             </div>
                          </div>
                        ))}
                    </div>

                    <div className="p-6 rounded-2xl bg-primary text-white shadow-lg relative overflow-hidden">
                        <div className="relative" style={{ zIndex: 1 }}>
                            <h4 className="m-0 mb-2">Sync Reminder</h4>
                            <p className="small m-0 opacity-80 mb-4 font-medium">Please sync your digital prescriptions before the end of your shift.</p>
                            <button className="w-full py-2 bg-white text-primary rounded-lg font-bold small border-none cursor-pointer">Sync Records</button>
                        </div>
                        <div className="absolute" style={{ right: '-10px', bottom: '-10px', opacity: 0.1, zIndex: 0 }}>
                            <Stethoscope size={80} />
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .h4 { font-size: 1.1rem; }
                .h3 { font-size: 1.5rem; letter-spacing: -0.02em; }
                .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
                .btn-icon-sm { padding: 6px; border-radius: 8px; cursor: pointer; border: none; background: transparent; transition: all 0.2s; }
                .btn-icon-sm:hover { scale: 1.1; }
                .sticky-top { position: sticky; top: 20px; }
                .bg-background { background: #F3F4F6; }
                .hover-translate-y-1:hover { transform: translateY(-2px); border-color: var(--color-primary); }
            `}} />
        </div>
    );
};
