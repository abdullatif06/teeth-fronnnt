import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  Clock, 
  Camera, 
  Save,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';

export const MerchantProfile = () => {
  const [profile] = useState({
    name: 'Global Dental Supplies',
    registration: 'REG-11922-LX',
    email: 'contact@globaldental.com',
    phone: '+962 79 123 4567',
    website: 'www.globaldental.com',
    location: 'Amman, Jordan - Airport Road',
    joined: 'Jan 2024',
    status: 'Verified Partner'
  });

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Business Profile</h1>
          <p className="text-muted">Manage your public storefront identity and contact information</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="record-grid" style={{ gridTemplateColumns: '350px minmax(0, 1fr)' }}>
        {/* Profile Sidebar */}
        <div className="d-flex flex-column gap-6">
          <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm text-center">
             <div className="relative d-inline-block mb-6">
                <div className="p-8 rounded-2xl bg-surface border shadow-sm">
                   <Building2 size={64} className="text-primary" />
                </div>
                <button className="absolute p-2 bg-white border rounded-full shadow-lg" style={{ right: '-10px', bottom: '-10px' }}>
                  <Camera size={16} className="text-muted" />
                </button>
             </div>
             <h2 className="mb-1 text-dark">{profile.name}</h2>
             <div className="d-flex justify-center mb-6">
                <span className="badge badge-success d-flex align-center gap-1">
                  <ShieldCheck size={14} /> {profile.status}
                </span>
             </div>
             <div className="d-flex flex-column gap-4 text-left border-top pt-6">
                <div className="d-flex align-center gap-3 text-muted small">
                  <MapPin size={16} className="text-primary" /> {profile.location}
                </div>
                <div className="d-flex align-center gap-3 text-muted small">
                  <Phone size={16} className="text-primary" /> {profile.phone}
                </div>
                <div className="d-flex align-center gap-3 text-muted small">
                  <Mail size={16} className="text-primary" /> {profile.email}
                </div>
                <div className="d-flex align-center gap-3 text-muted small">
                  <Globe size={16} className="text-primary" /> {profile.website}
                </div>
             </div>
          </div>

          <div className="glass-morphism p-6 rounded-2xl border bg-white shadow-sm">
             <h4 className="mb-4">Social Links</h4>
             <div className="d-flex flex-column gap-3">
                <div className="d-flex bg-background p-3 rounded-xl border border-dashed align-center gap-3">
                   <Twitter size={18} className="text-info" />
                   <span className="text-muted small font-bold">@global_dental</span>
                </div>
                <div className="d-flex bg-background p-3 rounded-xl border border-dashed align-center gap-3">
                   <Linkedin size={18} className="text-primary" />
                   <span className="text-muted small font-bold">Global Dental Supplies</span>
                </div>
             </div>
          </div>
        </div>

        {/* Settings Panels */}
        <div className="d-flex flex-column gap-6">
           <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
              <h3 className="mb-6 border-bottom pb-4">General Information</h3>
              <div className="record-grid grid-2 gap-6 mb-6">
                 <div>
                    <label className="x-small font-bold text-muted d-block mb-2">Legal Entity Name</label>
                    <input type="text" className="w-full p-4 bg-background border rounded-xl font-semibold" defaultValue={profile.name} />
                 </div>
                 <div>
                    <label className="x-small font-bold text-muted d-block mb-2">Registration ID</label>
                    <input type="text" className="w-full p-4 bg-background border rounded-xl font-semibold font-mono" defaultValue={profile.registration} />
                 </div>
              </div>
              <div className="mb-6">
                 <label className="x-small font-bold text-muted d-block mb-2">About Company</label>
                 <textarea rows="4" className="w-full p-4 bg-background border rounded-xl font-medium" defaultValue="Leading provider of professional dental equipment and clinical consumables in the MENA region." />
              </div>
           </div>

           <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
              <div className="d-flex justify-between align-center mb-6 border-bottom pb-4">
                 <h3 className="m-0">Operations</h3>
                 <div className="small font-bold text-muted d-flex align-center gap-2">
                    <Clock size={16} /> Time Zone: GMT+3
                 </div>
              </div>
              <div className="record-grid grid-2 gap-6">
                 <div>
                    <label className="x-small font-bold text-muted d-block mb-2">Support Email</label>
                    <input type="email" className="w-full p-4 bg-background border rounded-xl font-semibold" defaultValue="support@globaldental.com" />
                 </div>
                 <div>
                    <label className="x-small font-bold text-muted d-block mb-2">Warehouse Address</label>
                    <input type="text" className="w-full p-4 bg-background border rounded-xl font-semibold" defaultValue="Warehouse 14, Industrial Zone" />
                 </div>
              </div>
           </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
        .bg-background { background: #F8FAFC; }
        .border-dashed { border-style: dashed; }
        .absolute { position: absolute; }
      `}} />
    </div>
  );
};
