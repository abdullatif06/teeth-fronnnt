import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  CheckSquare, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  ArrowUpRight,
  User,
  Stethoscope,
  ChevronRight,
  Bell,
  Activity,
  Plus
} from 'lucide-react';

export const DoctorOverview = () => {
    const [stats, setStats] = useState({
        TotalPatients: 145,
        TotalAppointments: 320,
        AppointmentsThisMonth: 42,
        PendingAppointments: 5,
        CompletionRate: 92.5,
        TotalRevenue: 15400.00
    });

    const upcomingAppointments = [
      { id: 1, patient: 'Ahmad Mustafa', time: '10:00 AM', status: 'Consultation', urgent: true },
      { id: 2, patient: 'Laila Hassan', time: '11:30 AM', status: 'Follow-up', urgent: false },
      { id: 3, patient: 'Zaid Al-Ali', time: '02:00 PM', status: 'Cleaning', urgent: false },
    ];

    return (
        <div className="w-full">
            <div className="d-flex justify-between align-center mb-8">
                <div>
                  <h1 className="mb-1 text-dark">Welcome back, Dr. Sarah</h1>
                  <p className="text-muted">You have 8 patients scheduled for today.</p>
                </div>
                <button className="btn-primary d-flex align-center gap-2 px-6 py-3">
                  <Plus size={18} />
                  <span>New Appointment</span>
                </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="record-grid grid-4 mb-8">
                <div className="glass-morphism p-6 rounded-2xl border shadow-sm bg-white overflow-hidden relative">
                    <div className="d-flex justify-between mb-4">
                        <div className="p-3 rounded-xl bg-primary-light text-primary"><Users size={24} /></div>
                        <span className="text-success small font-bold d-flex align-center gap-1">
                          +12% <ArrowUpRight size={14} />
                        </span>
                    </div>
                    <div className="text-muted small uppercase font-bold mb-1">Total Patients</div>
                    <div className="font-bold h2 m-0 text-dark">{stats.TotalPatients}</div>
                    <div className="absolute" style={{ right: '-20px', bottom: '-20px', opacity: 0.03 }}>
                      <Users size={120} />
                    </div>
                </div>

                <div className="glass-morphism p-6 rounded-2xl border shadow-sm bg-white">
                    <div className="d-flex justify-between mb-4">
                        <div className="p-3 rounded-xl text-info" style={{ background: '#E0F2FE' }}><Clock size={24} /></div>
                    </div>
                    <div className="text-muted small uppercase font-bold mb-1">Today's Visits</div>
                    <div className="font-bold h2 m-0 text-dark">8</div>
                </div>

                <div className="glass-morphism p-6 rounded-2xl border shadow-sm bg-white">
                    <div className="d-flex justify-between mb-4">
                        <div className="p-3 rounded-xl text-warning" style={{ background: '#FFFBEB' }}><Bell size={24} /></div>
                    </div>
                    <div className="text-muted small uppercase font-bold mb-1">Pending Sync</div>
                    <div className="font-bold h2 m-0 text-dark">{stats.PendingAppointments}</div>
                </div>

                <div className="glass-morphism p-6 rounded-2xl border shadow-sm bg-white">
                    <div className="d-flex justify-between mb-4">
                        <div className="p-3 rounded-xl text-success" style={{ background: '#DCFCE7' }}><TrendingUp size={24} /></div>
                    </div>
                    <div className="text-muted small uppercase font-bold mb-1">Clinical Score</div>
                    <div className="font-bold h2 m-0 text-dark">{stats.CompletionRate}%</div>
                </div>
            </div>

            <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1.5fr) 1fr' }}>
                {/* Appointment Stream */}
                <div className="glass-morphism rounded-2xl p-6 border bg-white shadow-sm h-fit">
                    <div className="d-flex justify-between align-center mb-6">
                        <h3 className="m-0 d-flex align-center gap-2">
                           <Activity className="text-primary" size={20} />
                           Appointment Timeline
                        </h3>
                        <button className="text-primary small font-bold bg-transparent border-none cursor-pointer hover-underline">View Calendar</button>
                    </div>

                    <div className="d-flex flex-column gap-4">
                        {upcomingAppointments.map((apt, index) => (
                            <div key={apt.id} className="p-4 rounded-xl border d-flex justify-between align-center hover-bg-light transition-all cursor-pointer group">
                                <div className="d-flex align-center gap-4">
                                    <div className="text-center bg-background rounded-lg border p-2" style={{ minWidth: '70px' }}>
                                        <div className="font-bold text-primary">{apt.time.split(' ')[0]}</div>
                                        <div className="x-small text-muted">{apt.time.split(' ')[1]}</div>
                                    </div>
                                    <div className="vr" style={{ width: '1px', height: '40px', background: 'var(--color-border)' }}></div>
                                    <div>
                                        <div className="font-bold text-dark d-flex align-center gap-2">
                                          {apt.patient}
                                          {apt.urgent && <span className="p-1 px-2 bg-error-light text-error x-small rounded-lg">High Priority</span>}
                                        </div>
                                        <div className="text-muted small">{apt.status}</div>
                                    </div>
                                </div>
                                <div className="d-flex align-center gap-4">
                                  <div className="btn-icon-sm group-hover:bg-primary-light group-hover:text-primary transition-all">
                                    <ChevronRight size={20} />
                                  </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Patient Summary Sideboard */}
                <div className="d-flex flex-column gap-6 text-dark">
                    <div className="glass-morphism p-8 rounded-2xl border bg-white shadow-sm" style={{ background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)', color: 'white' }}>
                        <div className="d-flex justify-between align-center mb-6">
                             <div className="p-2 px-3 rounded-lg bg-white bg-opacity-20 x-small font-bold">NEXT PATIENT</div>
                             <div className="text-success bg-white rounded-full p-1"><CheckSquare size={14} /></div>
                        </div>
                        <h2 className="mb-1 text-white">{upcomingAppointments[0].patient}</h2>
                        <p className="small mb-6 text-white text-opacity-80">Scheduled for {upcomingAppointments[0].time} • Room 302</p>
                        
                        <div className="p-4 rounded-xl bg-white bg-opacity-10 mb-6 font-medium italic small">
                           "Patient reports sensitivity to cold liquids in the upper left quadrant."
                        </div>

                        <button className="w-full py-4 bg-white text-primary rounded-xl font-bold shadow-xl border-none cursor-pointer hover:scale-105 transition-all d-flex align-center justify-center gap-2">
                            <span>Start Consultation</span>
                            <ArrowRight size={18} />
                        </button>
                    </div>

                    <div className="glass-morphism p-6 rounded-2xl border bg-white shadow-sm">
                        <h4 className="mb-4 d-flex align-center gap-2 text-dark">
                           <Activity size={18} className="text-primary" />
                           Clinic Performance
                        </h4>
                        <div className="d-flex flex-column gap-4">
                           <div className="d-flex justify-between align-center">
                              <span className="text-muted small">New Record Completion</span>
                              <span className="font-bold">42%</span>
                           </div>
                           <div className="w-full bg-background rounded-full h-1.5">
                              <div className="bg-primary h-full rounded-full" style={{ width: '42%' }}></div>
                           </div>
                           <div className="d-flex justify-between align-center mt-2">
                              <span className="text-muted small">Digital Prescriptions</span>
                              <span className="font-bold">88%</span>
                           </div>
                           <div className="w-full bg-background rounded-full h-1.5">
                              <div className="bg-success h-full rounded-full" style={{ width: '88%' }}></div>
                           </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .h2 { font-size: 2rem; letter-spacing: -0.02em; }
                .h3 { font-size: 1.25rem; font-weight: 700; color: #111827; }
                .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; }
                .bg-error-light { background: #FEF2F2; color: #991B1B; }
                .bg-primary-light { background: #EEF2FF; }
                .btn-icon-sm { padding: 4px; border-radius: 8px; cursor: pointer; color: #9CA3AF; }
                .group:hover .btn-icon-sm { background: #EEF2FF; color: var(--color-primary); }
                .hover-bg-light:hover { background: #F9FAFB; }
                .vr { opacity: 0.3; }
                .absolute { position: absolute; }
                .hover\\:scale-105:hover { transform: scale(1.02); }
                .bg-background { background: #F3F4F6; }
            `}} />
        </div>
    );
};

const ArrowRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);
