import React, { useState } from 'react';
import { 
  FileCheck, 
  User, 
  ExternalLink, 
  CheckCircle, 
  XSquare, 
  Clock, 
  FileText, 
  Shield, 
  Search,
  Filter,
  Eye,
  AlertCircle
} from 'lucide-react';

export const DoctorVerifications = () => {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [filterStatus, setFilterStatus] = useState('pending');

  const verificationRequests = [
    { 
      id: 'VR-1001', 
      doctorName: 'Dr. Sarah Ahmed', 
      specialty: 'Orthodontics', 
      licenseNo: 'MED-992837', 
      submittedAt: '2026-04-20 14:30', 
      status: 'pending',
      university: 'Damascus University',
      gradYear: 2015,
      documents: ['Medical_License.pdf', 'Professional_ID.jpg']
    },
    { 
      id: 'VR-1002', 
      doctorName: 'Dr. John Smith', 
      specialty: 'General Dentistry', 
      licenseNo: 'DEN-882711', 
      submittedAt: '2026-04-21 09:15', 
      status: 'pending',
      university: 'Cairo University',
      gradYear: 2012,
      documents: ['Medical_License.png']
    },
    { 
      id: 'VR-1003', 
      doctorName: 'Dr. Elena Petrova', 
      specialty: 'Periodontics', 
      licenseNo: 'PER-772819', 
      submittedAt: '2026-04-18 11:20', 
      status: 'approved',
      university: 'Moscow Dental Inst.',
      gradYear: 2010,
      documents: ['Board_Cert.pdf']
    }
  ];

  const filteredRequests = verificationRequests.filter(req => 
    filterStatus === 'all' ? true : req.status === filterStatus
  );

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Credential Verification</h1>
          <p className="text-muted">Review and approve professional clinical licenses</p>
        </div>
        <div className="d-flex gap-4">
          <div className="stat-pill glass-morphism p-3 px-6 rounded-2xl border d-flex align-center gap-3">
            <Clock className="text-warning" size={20} />
            <div>
              <div className="font-bold" style={{ fontSize: '1.1rem' }}>{verificationRequests.filter(r => r.status === 'pending').length}</div>
              <div className="text-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>Pending Review</div>
            </div>
          </div>
        </div>
      </div>

      <div className="record-grid h-full" style={{ gridTemplateColumns: 'minmax(400px, 1fr) 450px' }}>
        {/* List View */}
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

          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden" style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid var(--color-border)' }}>
            {filteredRequests.map((req) => (
              <div 
                key={req.id} 
                onClick={() => setSelectedRequest(req)}
                className={`p-5 border-bottom cursor-pointer transition-all hover-bg-light ${selectedRequest?.id === req.id ? 'bg-background border-l-4 border-primary' : ''}`}
                style={{ 
                  borderLeft: selectedRequest?.id === req.id ? '4px solid var(--color-primary)' : '4px solid transparent',
                  background: selectedRequest?.id === req.id ? 'var(--color-primary-light)' : 'white',
                  borderBottom: '1px solid var(--color-border)'
                }}
              >
                <div className="d-flex justify-between align-center mb-1">
                  <span className="font-bold">{req.doctorName}</span>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>{req.id}</span>
                </div>
                <div className="d-flex justify-between align-center">
                  <div className="text-muted" style={{ fontSize: '0.85rem' }}>{req.specialty} • {req.licenseNo}</div>
                  <div className="d-flex align-center gap-1 text-muted" style={{ fontSize: '0.75rem' }}>
                    <Clock size={12} /> {req.submittedAt.split(' ')[0]}
                  </div>
                </div>
              </div>
            ))}
            {filteredRequests.length === 0 && (
              <div className="p-10 text-center">
                <FileCheck size={48} className="text-muted mb-3 mx-auto" />
                <h4 className="text-muted">No pending verifications</h4>
              </div>
            )}
          </div>
        </div>

        {/* Detail View */}
        <div className="glass-morphism rounded-2xl p-8 border sticky-top shadow-xl h-fit" style={{ minHeight: '600px', backgroundColor: 'white' }}>
          {selectedRequest ? (
            <div className="animate-fade-in shadow-sm">
              <div className="d-flex align-center gap-4 mb-8">
                <div style={{ width: 60, height: 60, borderRadius: '16px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={32} />
                </div>
                <div>
                  <h3 className="mb-0">{selectedRequest.doctorName}</h3>
                  <div className="text-muted">{selectedRequest.specialty}</div>
                </div>
              </div>

              <h5 className="text-muted mb-4 uppercase font-bold" style={{ fontSize: '0.7rem', letterSpacing: '0.05em' }}>Education & Certification</h5>
              <div className="bg-background p-4 rounded-xl mb-8 d-flex flex-column gap-3" style={{ background: 'var(--color-background)' }}>
                <div className="d-flex justify-between">
                  <span className="text-muted">License Number:</span>
                  <span className="font-semibold">{selectedRequest.licenseNo}</span>
                </div>
                <div className="d-flex justify-between">
                  <span className="text-muted">University:</span>
                  <span className="font-semibold">{selectedRequest.university}</span>
                </div>
                <div className="d-flex justify-between">
                  <span className="text-muted">Graduation Year:</span>
                  <span className="font-semibold">{selectedRequest.gradYear}</span>
                </div>
              </div>

              <h5 className="text-muted mb-4 uppercase font-bold" style={{ fontSize: '0.7rem', letterSpacing: '0.05em' }}>Uploaded Documents</h5>
              <div className="d-flex flex-column gap-3 mb-8">
                {selectedRequest.documents.map((doc, idx) => (
                  <div key={idx} className="p-3 bg-white border rounded-xl d-flex align-center justify-between hover-border-primary cursor-pointer transition-all">
                    <div className="d-flex align-center gap-3">
                      <FileText size={18} className="text-primary" />
                      <span className="font-semibold" style={{ fontSize: '0.85rem' }}>{doc}</span>
                    </div>
                    <Eye size={16} className="text-muted" />
                  </div>
                ))}
              </div>

              <div className="d-flex flex-column gap-3 mt-10">
                <button 
                  className="btn-primary w-full py-3 d-flex align-center justify-center gap-2"
                  onClick={() => alert(`Approved ${selectedRequest.doctorName}`)}
                >
                  <CheckCircle size={18} />
                  <span>Approve Credentials</span>
                </button>
                <div className="d-flex gap-2">
                  <button className="btn-secondary flex-1 border-danger text-danger hover-bg-danger-light d-flex align-center justify-center gap-2" style={{ border: '1px solid #fed7d7', color: '#e53e3e' }}>
                    <XSquare size={18} />
                    <span>Reject</span>
                  </button>
                  <button className="btn-secondary flex-1 d-flex align-center justify-center gap-2">
                    <AlertCircle size={18} />
                    <span>Query</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full d-flex flex-column align-center justify-center text-center py-20">
              <Shield size={64} className="text-muted mb-4" style={{ opacity: 0.2 }} />
              <h3 className="text-muted">Review Required</h3>
              <p className="text-muted mx-auto" style={{ maxWidth: '240px' }}>Select a doctor from the list to inspect their credentials and professional standing.</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .border-danger { border-color: #feb2b2; }
        .text-danger { color: #e53e3e; }
        .hover-bg-danger-light:hover { background-color: #fff5f5; }
        .sticky-top { position: sticky; top: 20px; }
        .cursor-pointer { cursor: pointer; }
        .mx-auto { margin-left: auto; margin-right: auto; }
      `}} />
    </div>
  );
};
