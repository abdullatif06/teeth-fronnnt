import React, { useState } from 'react';
import { 
  Bell, 
  Send, 
  Users, 
  Shield, 
  Smartphone, 
  Mail, 
  History, 
  Plus, 
  Trash2, 
  Search,
  MessageSquare,
  Globe,
  AlertCircle,
  Eye,
  Settings
} from 'lucide-react';

export const AdminNotifications = () => {
  const [activeTab, setActiveTab] = useState('sent');

  const history = [
    {
      id: 'NOT-001',
      title: 'Platform Maintenance Notice',
      message: 'The platform will be down for scheduled maintenance on Sunday, April 26th.',
      target: 'All Users',
      sentAt: '2026-04-22 09:00 AM',
      type: 'System Broadcast',
      reads: '1.2k'
    },
    {
      id: 'NOT-002',
      title: 'New Product Policy Updated',
      message: 'All merchants must now provide VAT certificates for product listings.',
      target: 'Merchants Only',
      sentAt: '2026-04-20 02:30 PM',
      type: 'Policy Update',
      reads: '85'
    },
    {
      id: 'NOT-003',
      title: 'Ramadan Clinical Hours',
      message: 'Please update your clinic hours for the upcoming holy month.',
      target: 'Doctors Only',
      sentAt: '2026-04-18 11:15 AM',
      type: 'Reminder',
      reads: '450'
    }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Notification Hub</h1>
          <p className="text-muted">Broadcast announcements and manage system alerts per user segment</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <Plus size={18} />
          <span>New Announcement</span>
        </button>
      </div>

      <div className="record-grid" style={{ gridTemplateColumns: 'minmax(400px, 1fr) 400px' }}>
        {/* Composition Tool */}
        <div className="d-flex flex-column gap-6">
          <div className="glass-morphism p-8 rounded-2xl border bg-white shadow-sm">
            <h3 className="mb-6 d-flex align-center gap-2">
              <MessageSquare className="text-primary" size={24} />
              Compose Broadcast
            </h3>
            
            <div className="d-flex flex-column gap-5">
              <div>
                <label className="small font-bold uppercase text-muted d-block mb-2">Announcement Title</label>
                <input type="text" placeholder="e.g. System Upgrade, New Policy..." className="w-full p-4 bg-background border rounded-xl font-semibold" />
              </div>

              <div>
                <label className="small font-bold uppercase text-muted d-block mb-2">Message Body</label>
                <textarea rows="4" placeholder="Enter your announcement content here..." className="w-full p-4 bg-background border rounded-xl" />
              </div>

              <div className="grid-2 gap-4">
                <div>
                  <label className="small font-bold uppercase text-muted d-block mb-2">Target Segment</label>
                  <select className="w-full p-4 bg-background border rounded-xl font-bold">
                    <option>All Platform Users</option>
                    <option>Doctors Only</option>
                    <option>Merchants Only</option>
                    <option>Patients Only</option>
                  </select>
                </div>
                <div>
                  <label className="small font-bold uppercase text-muted d-block mb-2">Priority Level</label>
                  <select className="w-full p-4 bg-background border rounded-xl font-bold">
                    <option>Normal Info</option>
                    <option>High Priority</option>
                    <option>Urgent Alert</option>
                  </select>
                </div>
              </div>

              <div className="d-flex gap-6 mt-2">
                <label className="d-flex align-center gap-2 cursor-pointer font-semibold text-sm">
                  <input type="checkbox" className="w-4 h-4" defaultChecked /> Web Push
                </label>
                <label className="d-flex align-center gap-2 cursor-pointer font-semibold text-sm">
                  <input type="checkbox" className="w-4 h-4" /> Email Notification
                </label>
                <label className="d-flex align-center gap-2 cursor-pointer font-semibold text-sm">
                  <input type="checkbox" className="w-4 h-4" /> In-App Alert
                </label>
              </div>

              <button className="btn-primary py-4 d-flex align-center justify-center gap-3 shadow-lg">
                <Send size={20} />
                <span>Publish Announcement</span>
              </button>
            </div>
          </div>
        </div>

        {/* History / Status Sideboard */}
        <div className="d-flex flex-column gap-6">
          <div className="glass-morphism p-6 rounded-2xl border bg-white shadow-sm flex-1">
            <div className="d-flex justify-between align-center mb-6">
              <h4 className="m-0 d-flex align-center gap-2">
                <History size={18} className="text-muted" />
                Notification Log
              </h4>
              <button className="small text-primary font-bold bg-transparent border-none cursor-pointer hover-underline">Clear History</button>
            </div>

            <div className="d-flex flex-column gap-4">
              {history.map(item => (
                <div key={item.id} className="p-4 bg-background rounded-xl border border-dashed transition-all hover-border-primary cursor-pointer">
                  <div className="d-flex justify-between mb-2">
                    <span className="x-small text-primary">{item.type}</span>
                    <div className="d-flex align-center gap-1 text-muted" style={{ fontSize: '0.7rem' }}>
                       <Eye size={10} /> {item.reads} views
                    </div>
                  </div>
                  <div className="font-bold text-sm mb-1">{item.title}</div>
                  <div className="text-muted small mb-3 truncate-2">{item.message}</div>
                  <div className="d-flex justify-between align-center">
                    <div className="small font-bold text-info d-flex align-center gap-1">
                      <Users size={12} /> {item.target}
                    </div>
                    <div className="x-small text-muted">{item.sentAt.split(' ')[1]} {item.sentAt.split(' ')[2]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-morphism p-6 rounded-2xl border shadow-sm" style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)', color: 'white' }}>
            <h4 className="m-0 mb-2">Broadcast Limits</h4>
            <p className="small m-0 mb-4" style={{ opacity: 0.8 }}>You have sent 12 out of 50 allowed global broadcasts this month.</p>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mb-4">
              <div className="bg-white h-full rounded-full" style={{ width: '24%' }}></div>
            </div>
            <button className="w-full py-2 bg-white text-primary rounded-lg font-bold small border-none cursor-pointer">Upgrade Capacity</button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .small { font-size: 0.85rem; }
        .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
        .truncate-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .hover-border-primary:hover { border-color: var(--color-primary); border-style: solid; }
        .bg-background { background-color: var(--color-background); }
      `}} />
    </div>
  );
};
