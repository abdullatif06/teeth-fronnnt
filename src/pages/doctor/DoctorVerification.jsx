import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Upload, 
  FileText, 
  CreditCard, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Building,
  Briefcase,
  ChevronRight
} from 'lucide-react';

export const DoctorVerification = () => {
  const [step, setStep] = useState(1);
  const [verificationStatus, setVerificationStatus] = useState('not_submitted'); // not_submitted, pending, verified, rejected

  const renderStatus = () => {
    switch (verificationStatus) {
      case 'pending':
        return (
          <div className="glass-morphism p-6 rounded-2xl mb-8 border-l-4 border-warning d-flex align-center gap-4 animate-fade-in" style={{ borderColor: 'var(--color-warning)' }}>
            <div style={{ padding: '12px', background: '#FEFCBF', borderRadius: '50%', color: '#744210' }}>
              <Clock size={28} />
            </div>
            <div>
              <h3 className="mb-1">Verification in Progress</h3>
              <p className="text-muted m-0">Our clinical review committee is verifying your credentials. This usually takes 24-48 hours.</p>
            </div>
          </div>
        );
      case 'verified':
        return (
          <div className="glass-morphism p-6 rounded-2xl mb-8 border-l-4 border-success d-flex align-center gap-4 animate-fade-in" style={{ borderColor: 'var(--color-success)' }}>
            <div style={{ padding: '12px', background: '#C6F6D5', borderRadius: '50%', color: '#22543D' }}>
              <ShieldCheck size={28} />
            </div>
            <div>
              <h3 className="mb-1 text-success">Identity Verified</h3>
              <p className="text-muted m-0">Your professional profile is now verified. You have full access to surgery scheduling and records.</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="glass-morphism p-6 rounded-2xl mb-8 border d-flex align-center justify-between">
            <div className="d-flex align-center gap-4">
              <div style={{ padding: '12px', background: 'var(--color-primary-light)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                <ShieldCheck size={28} />
              </div>
              <div>
                <h3 className="mb-1">Professional Verification</h3>
                <p className="text-muted m-0">Complete your profile to unlock all platform features and build patient trust.</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>Step {step} of 3</span>
              <div className="d-flex gap-1 mt-2">
                {[1, 2, 3].map(s => (
                  <div key={s} style={{ width: '40px', height: '4px', background: s <= step ? 'var(--color-primary)' : 'var(--color-border)', borderRadius: '2px' }}></div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4">
      <div className="mb-8">
        <h1 className="mb-2">Verify Your Professional Profile</h1>
        <p className="text-muted">Required for clinical operations and electronic prescriptions</p>
      </div>

      {renderStatus()}

      <div className="record-grid" style={{ gridTemplateColumns: '280px 1fr' }}>
        {/* Navigation Sidebar */}
        <div className="d-flex flex-column gap-2">
          {[
            { id: 1, label: 'Professional Details', icon: <Briefcase size={18} />, desc: 'Specialty & Practice' },
            { id: 2, label: 'Document Vault', icon: <FileText size={18} />, desc: 'License & Certificates' },
            { id: 3, label: 'Clinic Information', icon: <Building size={18} />, desc: 'Location & Team' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setStep(item.id)}
              className={`p-4 rounded-xl text-left border transition-all d-flex align-center gap-3 ${step === item.id ? 'bg-primary text-white border-primary shadow-md' : 'bg-surface hover-bg-light border-transparent'}`}
              style={{ 
                backgroundColor: step === item.id ? 'var(--color-primary)' : 'white',
                color: step === item.id ? 'white' : 'inherit',
                border: step === item.id ? '1px solid var(--color-primary)' : '1px solid transparent'
              }}
            >
              <div style={{ opacity: step === item.id ? 1 : 0.6 }}>{item.icon}</div>
              <div className="flex-1">
                <div className="font-semibold" style={{ fontSize: '0.9rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{item.desc}</div>
              </div>
              {step > item.id && <CheckCircle size={16} />}
            </button>
          ))}
          
          <div className="mt-8 p-6 bg-surface rounded-2xl border border-dashed text-center">
            <AlertCircle size={24} className="text-muted mb-2 mx-auto d-block" />
            <div className="font-semibold" style={{ fontSize: '0.85rem' }}>Need Help?</div>
            <p className="text-muted" style={{ fontSize: '0.75rem' }}>Contact our compliance team if you have issues with your documents.</p>
            <button className="text-primary font-semibold" style={{ fontSize: '0.8rem' }}>Open Support Chat</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="glass-morphism p-8 rounded-2xl animate-fade-in shadow-xl">
          {step === 1 && (
            <div>
              <h2 className="mb-6">Professional Details</h2>
              <div className="grid-2 gap-6 mb-6">
                <div>
                  <label className="d-block mb-2 font-semibold">Specialty</label>
                  <select className="w-full">
                    <option>General Dentist</option>
                    <option>Orthodontist</option>
                    <option>Periodontist</option>
                    <option>Oral Surgeon</option>
                  </select>
                </div>
                <div>
                  <label className="d-block mb-2 font-semibold">License Number</label>
                  <input type="text" className="w-full" placeholder="e.g. DL-99283-X" />
                </div>
              </div>
              <div className="mb-6">
                <label className="d-block mb-2 font-semibold">Years of Practice</label>
                <input type="number" className="w-full" placeholder="5" />
              </div>
              <div className="mb-6">
                <label className="d-block mb-2 font-semibold">University of Graduation</label>
                <input type="text" className="w-full" placeholder="e.g. Harvard School of Dental Medicine" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="mb-6">Document Vault</h2>
              <p className="text-muted mb-6">Upload clear copies of your credentials. Accepted formats: PDF, JPG, PNG (Max 5MB).</p>
              
              <div className="d-flex flex-column gap-6">
                <div className="p-8 border-dashed border-2 rounded-2xl text-center bg-background hover-border-primary transition-all cursor-pointer">
                  <Upload size={32} className="text-primary mb-3 mx-auto" />
                  <div className="font-semibold mb-1">Medical License</div>
                  <p className="text-muted small">Drop files here or click to browse</p>
                </div>

                <div className="p-8 border-dashed border-2 rounded-2xl text-center bg-background hover-border-primary transition-all cursor-pointer">
                  <CreditCard size={32} className="text-primary mb-3 mx-auto" />
                  <div className="font-semibold mb-1">Professional Identification</div>
                  <p className="text-muted small">National ID, Passport or Medical Board Card</p>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="mb-6">Clinic Information</h2>
              <div className="mb-6">
                <label className="d-block mb-2 font-semibold">Clinic Name</label>
                <input type="text" className="w-full" placeholder="Modern Dental Health" />
              </div>
              <div className="mb-6">
                <label className="d-block mb-2 font-semibold">Clinic Address</label>
                <textarea className="w-full" rows="3" placeholder="Street, Building, Floor..."></textarea>
              </div>
              <div className="grid-2 gap-6">
                <div>
                  <label className="d-block mb-2 font-semibold">Contact Email</label>
                  <input type="email" className="w-full" placeholder="contact@clinic.com" />
                </div>
                <div>
                  <label className="d-block mb-2 font-semibold">Clinic Phone</label>
                  <input type="tel" className="w-full" placeholder="+1 555-0123" />
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 pt-8 border-top d-flex justify-between">
            <button 
              className="btn-secondary px-8" 
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Back
            </button>
            {step < 3 ? (
              <button className="btn-primary d-flex align-center gap-2 px-8" onClick={() => setStep(step + 1)}>
                <span>Next Section</span>
                <ChevronRight size={18} />
              </button>
            ) : (
              <button 
                className="btn-primary px-8 d-flex align-center gap-2"
                onClick={() => {
                  setVerificationStatus('pending');
                  alert('Verification application submitted successfully!');
                }}
              >
                <ShieldCheck size={18} />
                <span>Submit Verification</span>
              </button>
            )}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .small { font-size: 0.85rem; }
        .hover-border-primary:hover { border-color: var(--color-primary); background-color: var(--color-primary-light); }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .text-center { text-align: center; }
        .cursor-pointer { cursor: pointer; }
      `}} />
    </div>
  );
};
