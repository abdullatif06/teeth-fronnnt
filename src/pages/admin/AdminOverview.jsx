import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  Store, 
  Activity, 
  CalendarCheck, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  Search,
  Bell,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AdminOverview = () => {
    const [stats, setStats] = useState({
        TotalUsers: 1420,
        TotalDoctors: 85,
        TotalMerchants: 42,
        PendingDoctorVerifications: 12,
        TotalAppointments: 3200,
        TotalRevenue: 145000.50,
        GrowthRate: 12.4
    });

    const [recentLogs] = useState([
        { id: 1, type: 'registration', user: 'Dr. Sarah Wilson', time: '2 mins ago', status: 'pending' },
        { id: 2, type: 'payment', user: 'Premium Dental Eq.', time: '15 mins ago', amount: '$1,200', status: 'success' },
        { id: 3, type: 'verification', user: 'Dr. Ahmad Mustafa', time: '1 hour ago', status: 'completed' },
        { id: 4, type: 'appointment', user: 'Clinic A - Ward 1', time: '2 hours ago', status: 'scheduled' }
    ]);

    return (
        <div className="w-full">
            {/* Header with Search & Quick Info */}
            <div className="d-flex justify-between align-center mb-8">
                <div>
                   <h1 className="mb-1" style={{ letterSpacing: '-0.02em' }}>Platform Intelligence</h1>
                   <p className="text-muted">Real-time overview of the Teeth ecosystem health and performance</p>
                </div>
                <div className="d-flex align-center gap-4">
                   <div className="d-flex align-center px-4 bg-white border rounded-2xl shadow-sm" style={{ width: '300px', height: '48px' }}>
                      <Search size={18} className="text-muted mr-3" />
                      <input type="text" placeholder="Global system search..." className="small border-none w-full bg-transparent font-medium" />
                   </div>
                   <button className="p-3 bg-white border rounded-2xl shadow-sm text-muted hover-text-dark transition-all relative">
                      <Bell size={20} />
                      <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
                   </button>
                </div>
            </div>

            {/* Main Metrics GRID */}
            <div className="record-grid grid-3 mb-8">
                {/* Revenue Card - Premium Focus */}
                <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-lg relative overflow-hidden" 
                     style={{ background: 'linear-gradient(135deg, #2B6CB0 0%, #1A365D 100%)', color: 'white' }}>
                    <div className="relative" style={{ zIndex: 1 }}>
                        <div className="d-flex justify-between align-center mb-6">
                           <div className="p-3 bg-white bg-opacity-10 rounded-2xl"><DollarSign size={24} /></div>
                           <div className="d-flex align-center gap-1 bg-success bg-opacity-20 text-success px-3 py-1 rounded-full text-xs font-bold">
                              <TrendingUp size={14} /> +18.2%
                           </div>
                        </div>
                        <div className="text-white text-opacity-60 x-small font-bold mb-1 uppercase tracking-wider">Gross Platform Revenue</div>
                        <div className="h1 font-bold m-0 mb-4" style={{ fontSize: '2.5rem' }}>${stats.TotalRevenue.toLocaleString()}</div>
                        <div className="small font-medium text-white text-opacity-70 d-flex align-center gap-1">
                           <ArrowUpRight size={14} /> $12,400 earned today
                        </div>
                    </div>
                </div>

                {/* User Stats Card */}
                <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm d-flex flex-column justify-between">
                    <div>
                        <div className="d-flex justify-between align-center mb-6">
                            <div className="p-3 bg-primary-light bg-opacity-30 text-primary rounded-2xl"><Users size={24} /></div>
                            <span className="text-muted text-xs font-bold">Updated Now</span>
                        </div>
                        <div className="text-muted x-small font-bold mb-1 uppercase tracking-wider">Total Active Base</div>
                        <div className="h2 font-bold m-0 text-dark mb-4">{stats.TotalUsers.toLocaleString()}</div>
                    </div>
                    <div className="d-flex gap-4 border-top pt-4">
                        <div>
                           <div className="x-small font-bold text-muted">Doctors</div>
                           <div className="font-bold text-primary">{stats.TotalDoctors}</div>
                        </div>
                        <div className="border-right mx-2"></div>
                        <div>
                           <div className="x-small font-bold text-muted">Merchants</div>
                           <div className="font-bold text-info">{stats.TotalMerchants}</div>
                        </div>
                    </div>
                </div>

                {/* Performance HUD */}
                <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
                    <div className="d-flex justify-between align-center mb-6">
                        <div className="p-3 bg-warning-light text-warning rounded-2xl"><ShieldCheck size={24} /></div>
                        <button className="text-primary small font-bold border-none bg-transparent d-flex align-center gap-1 hover-underline">
                           View All <ChevronRight size={14} />
                        </button>
                    </div>
                    <div className="text-muted x-small font-bold mb-1 uppercase tracking-wider">Verification Queue</div>
                    <div className="h2 font-bold m-0 text-dark mb-4">{stats.PendingDoctorVerifications} Pending</div>
                    <div className="w-full bg-background rounded-full h-2 mb-2">
                       <div className="bg-warning h-full rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <div className="x-small font-bold text-muted text-right">65% Capacity Utilized</div>
                </div>
            </div>

            {/* Lower Grid: Activity Feed & System Health */}
            <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1.5fr) 1fr' }}>
                {/* System Activity Hub */}
                <div className="admin-container bg-white rounded-3xl border shadow-sm h-fit">
                    <div className="p-6 border-bottom d-flex justify-between align-center">
                        <h3 className="m-0 d-flex align-center gap-2">
                           <Activity className="text-primary" size={20} />
                           System Logs
                        </h3>
                        <div className="d-flex gap-2">
                           <button className="btn-secondary py-2 px-4 rounded-xl small">Export Logs</button>
                           <button className="btn-primary py-2 px-4 rounded-xl small">Clear Cache</button>
                        </div>
                    </div>
                    <div className="p-2">
                        <table className="admin-table border-none">
                           <thead>
                              <tr>
                                 <th className="bg-transparent border-none">Type</th>
                                 <th className="bg-transparent border-none">User/Entity</th>
                                 <th className="bg-transparent border-none">Timestamp</th>
                                 <th className="bg-transparent border-none">Status</th>
                                 <th className="bg-transparent border-none text-right">Action</th>
                              </tr>
                           </thead>
                           <tbody>
                              {recentLogs.map(log => (
                                 <tr key={log.id} className="hover-bg-light">
                                    <td>
                                       <div className="d-flex align-center gap-2 font-bold capitalize small text-dark">
                                          {log.type === 'payment' && <DollarSign size={14} className="text-success" />}
                                          {log.type === 'registration' && <UserCheck size={14} className="text-primary" />}
                                          {log.type === 'verification' && <ShieldCheck size={14} className="text-info" />}
                                          {log.type === 'appointment' && <CalendarCheck size={14} className="text-warning" />}
                                          {log.type}
                                       </div>
                                    </td>
                                    <td className="font-semibold small">{log.user}</td>
                                    <td className="text-muted text-xs d-flex align-center gap-1">
                                       <Clock size={12} /> {log.time}
                                    </td>
                                    <td>
                                       <span className={`badge ${log.status === 'success' || log.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                                          {log.status}
                                       </span>
                                    </td>
                                    <td className="text-right">
                                       <button className="p-2 hover:bg-background rounded-lg border-none bg-transparent cursor-pointer text-muted"><ChevronRight size={16} /></button>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                    </div>
                    <div className="p-5 border-top text-center">
                       <button className="text-primary small font-bold border-none bg-transparent hover-underline">View Full Audit Trail</button>
                    </div>
                </div>

                {/* System Health / Quick Links */}
                <div className="d-flex flex-column gap-6">
                    <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
                        <h4 className="mb-6">Infrastructure Health</h4>
                        <div className="d-flex flex-column gap-6">
                           {[
                              { label: 'API Gateway', status: 'Healthy', value: '99.9%', color: 'text-success' },
                              { label: 'Cloud Database', status: 'Healthy', value: '99.8%', color: 'text-success' },
                              { label: 'Storage Hub', status: 'Load High', value: '84%', color: 'text-warning' }
                           ].map((item, i) => (
                              <div key={i} className="d-flex justify-between align-center">
                                 <div>
                                    <div className="font-bold small mb-1">{item.label}</div>
                                    <div className="x-small font-bold text-muted d-flex align-center gap-1">
                                       <CheckCircle2 size={12} className={item.color} /> {item.status}
                                    </div>
                                 </div>
                                 <div className="h4 font-bold m-0">{item.value}</div>
                              </div>
                           ))}
                        </div>
                    </div>

                    <div className="p-8 rounded-3xl border bg-white shadow-sm" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)', color: 'white' }}>
                        <h4 className="text-white mb-2">Platform Security</h4>
                        <p className="text-white text-opacity-60 small mb-6">Last firewall audit conducted 2 hours ago. No suspicious activities detected.</p>
                        <div className="d-flex align-center gap-3 p-4 bg-white bg-opacity-10 rounded-2xl border border-white border-opacity-10 mb-4">
                           <AlertCircle className="text-warning" size={20} />
                           <div className="font-bold small">1 blocked IP access attempts</div>
                        </div>
                        <button className="w-full py-4 bg-primary text-white border-none rounded-2xl font-bold shadow-xl cursor-pointer hover:bg-opacity-90 transition-all font-bold">
                           Review Security Protocols
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
                .h1 { font-size: 2.5rem; letter-spacing: -0.04em; }
                .h2 { font-size: 1.8rem; letter-spacing: -0.02em; }
                .tracking-wider { letter-spacing: 0.05em; }
                .bg-primary-light { background: #EEF2FF; }
                .bg-warning-light { background: #FFFBEB; }
            `}} />
        </div>
    );
};
