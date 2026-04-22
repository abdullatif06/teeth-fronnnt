import React from 'react';
import { 
  ShieldCheck, 
  UploadCloud, 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ShieldAlert,
  ChevronRight,
  Info
} from 'lucide-react';

export const MerchantVerification = () => {
  const steps = [
    { title: 'Business Registration', status: 'completed', description: 'Trade license and official registration docs.' },
    { title: 'VAT Certificate', status: 'completed', description: 'Tax registration for financial compliance.' },
    { title: 'Medical Equipment Permit', status: 'pending', description: 'Specialized permits for high-end dental turbines.' },
    { title: 'Warehouse Inspection', status: 'locked', description: 'On-site verification of storage conditions.' }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Platform Verification</h1>
          <p className="text-muted">Verify your business to unlock higher sales limits and premium badges</p>
        </div>
        <div className="p-2 px-4 rounded-full bg-warning-light text-warning small font-bold d-flex align-center gap-2 border border-warning border-opacity-20">
          <Clock size={16} /> Under Review
        </div>
      </div>

      <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) 400px' }}>
         <div className="d-flex flex-column gap-6">
            <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm overflow-hidden relative">
               <div className="relative" style={{ zIndex: 1 }}>
                  <h3 className="mb-2 d-flex align-center gap-2">
                     <ShieldCheck className="text-success" size={24} />
                     Merchant Trust Profile
                  </h3>
                  <p className="text-muted mb-8">Complete the following steps to become a verified dental supplier.</p>
                  
                  <div className="d-flex flex-column gap-6">
                     {steps.map((step, i) => (
                        <div key={i} className={`p-6 rounded-2xl border d-flex justify-between align-center transition-all ${step.status === 'locked' ? 'opacity-50 grayscale' : 'hover-bg-light'}`}>
                           <div className="d-flex align-center gap-4">
                              <div className={`p-3 rounded-full ${step.status === 'completed' ? 'bg-success text-white' : 'bg-background text-muted'}`}>
                                 {step.status === 'completed' ? <CheckCircle2 size={24} /> : <FileText size={24} />}
                              </div>
                              <div>
                                 <div className="font-bold text-dark">{step.title}</div>
                                 <div className="small text-muted">{step.description}</div>
                              </div>
                           </div>
                           <div className="d-flex align-center gap-4">
                              <span className={`x-small font-bold ${step.status === 'completed' ? 'text-success' : step.status === 'pending' ? 'text-warning' : 'text-muted'}`}>
                                 {step.status}
                              </span>
                              {step.status !== 'completed' && step.status !== 'locked' && (
                                <button className="btn-primary py-2 px-4 rounded-xl small">Upload Docs</button>
                              )}
                              {step.status === 'locked' && <ShieldAlert size={20} className="text-muted" />}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="absolute" style={{ right: '-50px', bottom: '-50px', opacity: 0.03 }}>
                  <ShieldCheck size={280} />
               </div>
            </div>
         </div>

         <div className="d-flex flex-column gap-6">
            <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm" style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)', color: 'white' }}>
               <h3 className="m-0 mb-4 text-white">Why Verify?</h3>
               <div className="d-flex flex-column gap-4 text-white text-opacity-90">
                  <div className="d-flex align-center gap-3 small font-medium">
                     <CheckCircle2 size={18} className="text-white" /> Global Verified Badge
                  </div>
                  <div className="d-flex align-center gap-3 small font-medium">
                     <CheckCircle2 size={18} className="text-white" /> Priority Search Results
                  </div>
                  <div className="d-flex align-center gap-3 small font-medium">
                     <CheckCircle2 size={18} className="text-white" /> Unlimited Product Posts
                  </div>
                  <div className="d-flex align-center gap-3 small font-medium">
                     <CheckCircle2 size={18} className="text-white" /> Instant Payout Hub
                  </div>
               </div>
            </div>

            <div className="glass-morphism p-6 rounded-2xl border bg-white shadow-sm">
               <div className="d-flex align-center gap-3 text-info mb-4">
                  <Info size={20} />
                  <h4 className="m-0">Requirement Info</h4>
               </div>
               <p className="small text-muted mb-0 leading-relaxed">
                  All documents must be in PDF or JPEG format and not exceed 5MB. Verification typically takes 3-5 business days after all documents are submitted.
               </p>
            </div>
         </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; }
        .bg-warning-light { background: #FFFBEB; }
        .bg-background { background: #F8FAFC; }
        .leading-relaxed { line-height: 1.6; }
      `}} />
    </div>
  );
};
