import React, { useState } from 'react';
import { DentalChart } from '../../components/DentalChart';
import { User, Calendar, Activity, Plus, FileText, Search } from 'lucide-react';

export const PatientDentalRecord = () => {
  const [selectedTooth, setSelectedTooth] = useState(null);
  
  // Mock Data
  const [teethRecords] = useState([
    { number: 16, status: 'filling', notes: 'Composite restoration (2025)' },
    { number: 17, status: 'cavity', notes: 'Distal caries detected' },
    { number: 38, status: 'missing', notes: 'Extracted in 2023' },
    { number: 46, status: 'crown', notes: 'Zirconia crown' },
  ]);

  const handleToothSelection = (number) => {
    const record = teethRecords.find(r => r.number === number);
    setSelectedTooth(record ? { ...record } : { number, status: 'healthy', notes: '' });
  };

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-6">
        <div>
          <h1 className="mb-1">Patient Dental Record</h1>
          <p className="text-muted">Clinical history and interactive treatment plan</p>
        </div>
        <div className="d-flex gap-3">
          <button className="btn-primary d-flex align-center gap-2">
            <Plus size={18} />
            <span>New Examination</span>
          </button>
        </div>
      </div>

      <div className="record-grid">
        <div className="main-chart-area">
          {/* Patient Quick Info */}
          <div className="login-card w-full max-w-full mb-4 d-flex justify-between align-center py-4 px-6 glass-morphism">
            <div className="d-flex align-center gap-4">
              <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)' }}>
                <User size={24} />
              </div>
              <div>
                <h3 className="mb-0">John Doe</h3>
                <span className="text-muted" style={{ fontSize: '0.85rem' }}>ID: #PT-8829 • 28 years old</span>
              </div>
            </div>
            <div className="d-flex gap-6">
              <div className="text-center">
                <div className="text-muted mb-1" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Visit</div>
                <div className="font-semibold">Oct 12, 2025</div>
              </div>
              <div className="text-center">
                <div className="text-muted mb-1" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hygiene Score</div>
                <div className="font-semibold text-success">85%</div>
              </div>
            </div>
          </div>

          <DentalChart patientData={teethRecords} onToothSelect={handleToothSelection} />
          
          {/* Recent History Table */}
          <div className="mt-6 dental-chart-container" style={{ padding: 'vars(--spacing-6)' }}>
            <h3 className="mb-4 d-flex align-center gap-2">
              <Activity size={20} className="text-primary" />
              Recent Clinical Findings
            </h3>
            <table className="w-full" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left' }}>
                  <th style={{ padding: '12px 8px' }}>Date</th>
                  <th style={{ padding: '12px 8px' }}>Tooth</th>
                  <th style={{ padding: '12px 8px' }}>Treatment</th>
                  <th style={{ padding: '12px 8px' }}>Status</th>
                  <th style={{ padding: '12px 8px' }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 8px' }}>Feb 20, 2026</td>
                  <td style={{ padding: '12px 8px' }}>#16</td>
                  <td style={{ padding: '12px 8px' }}>Composite Filling</td>
                  <td style={{ padding: '12px 8px' }}><span className="badge-role" style={{ backgroundColor: 'var(--status-filling)', color: 'var(--status-filling-text)' }}>Completed</span></td>
                  <td style={{ padding: '12px 8px' }} className="text-muted">Upper right first molar...</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 8px' }}>Jan 15, 2026</td>
                  <td style={{ padding: '12px 8px' }}>#17</td>
                  <td style={{ padding: '12px 8px' }}>Observation</td>
                  <td style={{ padding: '12px 8px' }}><span className="badge-role" style={{ backgroundColor: 'var(--status-cavity)', color: 'var(--status-cavity-text)' }}>Pending</span></td>
                  <td style={{ padding: '12px 8px' }} className="text-muted">Early stage enamel decay...</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="sidebar-panel glass-morphism">
          <div className="d-flex align-center gap-2 mb-6 text-primary">
            <FileText size={20} />
            <h3 className="mb-0">Tooth Details</h3>
          </div>

          {selectedTooth ? (
            <div className="animate-fade-in">
              <div className="text-center mb-6 py-4 bg-background rounded-lg" style={{ background: 'var(--color-background)', borderRadius: 'var(--border-radius-lg)' }}>
                <div className="font-semibold text-lg" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>#{selectedTooth.number}</div>
                <div className="text-muted">Selected Tooth</div>
              </div>

              <div className="mb-4">
                <label className="d-block mb-2 font-semibold">Condition</label>
                <select className="w-full" defaultValue={selectedTooth.status}>
                  <option value="healthy">Healthy</option>
                  <option value="cavity">Cavity / Decay</option>
                  <option value="filling">Filling / Restoration</option>
                  <option value="crown">Crown / Bridge</option>
                  <option value="missing">Missing / Extracted</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="d-block mb-2 font-semibold">Clinical Notes</label>
                <textarea 
                  className="w-full" 
                  rows="4" 
                  placeholder="Enter observations or treatment details..."
                  defaultValue={selectedTooth.notes}
                ></textarea>
              </div>

              <button className="btn-primary w-full mb-3">Update Record</button>
              <button className="w-full text-muted py-2" style={{ fontSize: '0.85rem' }}>View Radiographs</button>
            </div>
          ) : (
            <div className="h-full d-flex flex-column justify-center align-center text-center text-muted">
              <Search size={48} className="mb-4 opacity-20" />
              <p>Select a tooth from the chart to view clinical details</p>
            </div>
          )}

          <div className="mt-auto pt-6 border-top" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="d-flex align-center gap-2 mb-3">
              <Calendar size={16} className="text-muted" />
              <span className="font-semibold" style={{ fontSize: '0.85rem' }}>Upcoming Appointments</span>
            </div>
            <div className="p-3 rounded-md" style={{ background: 'var(--color-background)', fontSize: '0.8rem' }}>
              <div className="font-semibold">Scaling & Polishing</div>
              <div className="text-muted">May 15, 2026 • 10:00 AM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
