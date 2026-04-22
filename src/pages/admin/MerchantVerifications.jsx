import React, { useState } from 'react';
import { 
  Building2, 
  Store, 
  MapPin, 
  FileCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText, 
  Globe, 
  Truck,
  ShieldAlert,
  Search,
  ExternalLink
} from 'lucide-react';

export const MerchantVerifications = () => {
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [filterStatus, setFilterStatus] = useState('pending');

  const merchantRequests = [
    { 
      id: 'MER-8801', 
      companyName: 'Global Dental Supplies', 
      type: 'Distributor', 
      taxId: 'TX-992-110-33', 
      submittedAt: '2026-04-20', 
      status: 'pending',
      location: 'Dubai, UAE',
      website: 'www.globaldental.com',
      brands: ['3M Dental', 'Straumann'],
      documents: ['Business_License.pdf', 'Tax_Certificate.pdf', 'Warehouse_Permit.jpg']
    },
    { 
      id: 'MER-8802', 
      companyName: 'OrthoTech Solutions', 
      type: 'Manufacturer', 
      taxId: 'MF-442-998-00', 
      submittedAt: '2026-04-21', 
      status: 'pending',
      location: 'Amman, Jordan',
      website: 'www.orthotech.jo',
      brands: ['Self-Manufactured Brackets'],
      documents: ['Manufacturing_License.pdf']
    },
    { 
      id: 'MER-8803', 
      companyName: 'SmileEquip Co.', 
      type: 'Retailer', 
      taxId: 'RT-112-556-99', 
      submittedAt: '2026-04-15', 
      status: 'approved',
      location: 'Riyadh, KSA',
      website: 'www.smileequip.sa',
      brands: ['Dentsply', 'Kavo'],
      documents: ['Retail_License.pdf']
    }
  ];

  const filteredMerchants = merchantRequests.filter(m => 
    filterStatus === 'all' ? true : m.status === filterStatus
  );

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Merchant Governance</h1>
          <p className="text-muted">Verify business legitimacy and supply chain standards</p>
        </div>
        <div className="stat-pill glass-morphism p-3 px-6 rounded-2xl border d-flex align-center gap-3">
          <Store className="text-primary" size={20} />
          <div>
            <div className="font-bold" style={{ fontSize: '1.1rem' }}>{merchantRequests.filter(m => m.status === 'pending').length}</div>
            <div className="text-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>Active Requests</div>
          </div>
        </div>
      </div>

      <div className="record-grid h-full" style={{ gridTemplateColumns: 'minmax(400px, 1fr) 450px' }}>
        {/* Merchant Queue */}
        <div className="d-flex flex-column gap-4">
          <div className="d-flex gap-2 mb-2">
            {['pending', 'approved', 'rejected', 'all'].map(status => (
              <button 
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all ${filterStatus === status ? 'bg-primary text-white shadow-md' : 'bg-surface border text-muted hover-bg-light'}`}
                style={{ 
                  backgroundColor: filterStatus === status ? 'var(--color-primary)' : 'white',
                  color: filterStatus === status ? 'white' : 'inherit',
                  border: filterStatus === status ? 'none' : '1px solid var(--color-border)'
                }}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            {filteredMerchants.map((merchant) => (
              <div 
                key={merchant.id} 
                onClick={() => setSelectedMerchant(merchant)}
                className={`p-5 border-bottom cursor-pointer transition-all hover-bg-light ${selectedMerchant?.id === merchant.id ? 'bg-background border-l-4 border-primary' : ''}`}
                style={{ 
                  borderLeft: selectedMerchant?.id === merchant.id ? '4px solid var(--color-primary)' : '4px solid transparent',
                  background: selectedMerchant?.id === merchant.id ? 'var(--color-primary-light)' : 'white',
                  borderBottom: '1px solid var(--color-border)'
                }}
              >
                <div className="d-flex justify-between align-center mb-1">
                  <div className="d-flex align-center gap-2">
                    <Building2 size={16} className="text-muted" />
                    <span className="font-bold">{merchant.companyName}</span>
                  </div>
                  <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{merchant.type}</span>
                </div>
                <div className="d-flex justify-between align-center">
                  <div className="text-muted d-flex align-center gap-1" style={{ fontSize: '0.85rem' }}>
                    <MapPin size={12} /> {merchant.location}
                  </div>
                  <div className="d-flex align-center gap-1 text-muted" style={{ fontSize: '0.75rem' }}>
                    <Clock size={12} /> {merchant.submittedAt}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Business Profile */}
        <div className="glass-morphism rounded-2xl p-8 border sticky-top shadow-xl h-fit bg-white">
          {selectedMerchant ? (
            <div className="animate-fade-in">
              <div className="d-flex align-center gap-4 mb-8">
                <div style={{ width: 64, height: 64, borderRadius: '16px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Store size={32} />
                </div>
                <div>
                  <h3 className="mb-0">{selectedMerchant.companyName}</h3>
                  <div className="text-muted d-flex align-center gap-1">
                    <Globe size={14} /> {selectedMerchant.website}
                  </div>
                </div>
              </div>

              <div className="grid-2 gap-4 mb-8">
                <div className="p-4 bg-background rounded-xl border" style={{ background: 'var(--color-background)' }}>
                  <div className="text-muted small uppercase font-bold mb-1">Tax Identification</div>
                  <div className="font-semibold">{selectedMerchant.taxId}</div>
                </div>
                <div className="p-4 bg-background rounded-xl border" style={{ background: 'var(--color-background)' }}>
                  <div className="text-muted small uppercase font-bold mb-1">Business Type</div>
                  <div className="font-semibold">{selectedMerchant.type}</div>
                </div>
              </div>

              <h5 className="text-muted mb-4 uppercase font-bold small">Authorized Portfolio</h5>
              <div className="d-flex flex-wrap gap-2 mb-8">
                {selectedMerchant.brands.map((brand, i) => (
                  <span key={i} className="px-3 py-1 bg-surface border rounded-lg text-sm font-medium d-flex align-center gap-2">
                    <Truck size={14} className="text-primary" /> {brand}
                  </span>
                ))}
              </div>

              <h5 className="text-muted mb-4 uppercase font-bold small">Compliance Documents</h5>
              <div className="d-flex flex-column gap-3 mb-10">
                {selectedMerchant.documents.map((doc, idx) => (
                  <div key={idx} className="p-4 bg-white border rounded-xl d-flex align-center justify-between hover-border-primary cursor-pointer transition-all">
                    <div className="d-flex align-center gap-3">
                      <div className="p-2 rounded-lg bg-surface"><FileText size={18} className="text-primary" /></div>
                      <span className="font-bold" style={{ fontSize: '0.85rem' }}>{doc}</span>
                    </div>
                    <ExternalLink size={16} className="text-muted" />
                  </div>
                ))}
              </div>

              <div className="d-flex flex-column gap-3 mt-auto">
                <button 
                  className="btn-primary w-full py-4 d-flex align-center justify-center gap-2"
                  onClick={() => alert(`Verified ${selectedMerchant.companyName}`)}
                >
                  <FileCheck size={20} />
                  <span>Approve Merchant Access</span>
                </button>
                <div className="d-flex gap-2">
                  <button className="btn-secondary flex-1 border-danger text-danger d-flex align-center justify-center gap-2" style={{ border: '1px solid #fed7d7', color: '#e53e3e' }}>
                    <XCircle size={18} />
                    <span>Blacklist</span>
                  </button>
                  <button className="btn-secondary flex-1 d-flex align-center justify-center gap-2">
                    <ShieldAlert size={18} />
                    <span>Audit Request</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full d-flex flex-column align-center justify-center text-center py-24">
              <div className="mb-6 p-6 rounded-full bg-surface" style={{ opacity: 0.5 }}>
                <Building2 size={64} className="text-muted" />
              </div>
              <h3 className="text-muted">Merchant Selection Required</h3>
              <p className="text-muted mx-auto" style={{ maxWidth: '280px' }}>Review B2B supply requests to ensure business validity and premium service standards.</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .small { font-size: 0.7rem; letter-spacing: 0.05em; }
        .hover-border-primary:hover { border-color: var(--color-primary); }
        .sticky-top { position: sticky; top: 20px; }
        .cursor-pointer { cursor: pointer; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .text-center { text-align: center; }
      `}} />
    </div>
  );
};
