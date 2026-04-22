import React, { useState } from 'react';
import { 
  CreditCard, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText,
  User,
  ShieldCheck,
  TrendingUp,
  Wallet
} from 'lucide-react';

export const AdminPayments = () => {
  const [filter, setFilter] = useState('all');

  const transactions = [
    {
      id: 'TXN-55401',
      date: '2026-04-22 15:45',
      user: 'Dr. Sarah Ahmed',
      amount: 700.00,
      method: 'Visa •••• 4421',
      type: 'Order Payment',
      status: 'completed'
    },
    {
      id: 'TXN-55402',
      date: '2026-04-22 14:20',
      user: 'Ahmad Mustafa',
      amount: 250.00,
      method: 'MasterCard •••• 9900',
      type: 'Appointment Fee',
      status: 'completed'
    },
    {
      id: 'TXN-55403',
      date: '2026-04-21 11:30',
      user: 'SmileEquip Co.',
      amount: -1200.00,
      method: 'Bank Transfer',
      type: 'Merchant Payout',
      status: 'pending'
    },
    {
      id: 'TXN-55404',
      date: '2026-04-21 09:15',
      user: 'Dr. John Smith',
      amount: 800.00,
      method: 'Apple Pay',
      type: 'Order Payment',
      status: 'failed'
    }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Financial Oversight</h1>
          <p className="text-muted">Manage platform transactions, revenue, and clinical payouts</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <Download size={18} />
          <span>Financial Report</span>
        </button>
      </div>

      {/* Financial Health HUD */}
      <div className="record-grid grid-4 mb-8">
        <div className="glass-morphism p-5 rounded-2xl border bg-white">
          <div className="d-flex justify-between mb-4">
            <div className="p-2 rounded-lg bg-primary-light text-primary"><TrendingUp size={24} /></div>
            <span className="text-success small font-bold">+18%</span>
          </div>
          <div className="h3 font-bold m-0">$42,500.00</div>
          <div className="text-muted small font-semibold uppercase">Monthly Volume</div>
        </div>
        <div className="glass-morphism p-5 rounded-2xl border bg-white">
          <div className="d-flex justify-between mb-4">
            <div className="p-2 rounded-lg bg-success-light text-success"><DollarSign size={24} /></div>
          </div>
          <div className="h3 font-bold m-0">$8,240.00</div>
          <div className="text-muted small font-semibold uppercase">Platform Revenue</div>
        </div>
        <div className="glass-morphism p-5 rounded-2xl border bg-white">
          <div className="d-flex justify-between mb-4">
            <div className="p-2 rounded-lg bg-warning-light text-warning"><Clock size={24} /></div>
          </div>
          <div className="h3 font-bold m-0">$3,150.00</div>
          <div className="text-muted small font-semibold uppercase">Pending Payouts</div>
        </div>
        <div className="glass-morphism p-5 rounded-2xl border bg-white">
          <div className="d-flex justify-between mb-4">
            <div className="p-2 rounded-lg bg-info-light text-info"><Wallet size={24} /></div>
          </div>
          <div className="h3 font-bold m-0">248</div>
          <div className="text-muted small font-semibold uppercase">Active Wallets</div>
        </div>
      </div>

      <div className="admin-container bg-white rounded-2xl border shadow-sm">
        <div className="p-5 border-bottom d-flex justify-between align-center">
          <div className="d-flex gap-4">
            {['all', 'completed', 'pending', 'failed'].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`small font-bold capitalize transition-all ${filter === t ? 'text-primary' : 'text-muted hover-text-dark'}`}
                style={{ borderBottom: filter === t ? '2px solid var(--color-primary)' : '2px solid transparent', paddingBottom: '4px' }}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="d-flex gap-3">
             <div className="d-flex align-center px-3 bg-background rounded-lg border" style={{ width: '250px', height: '36px' }}>
                <Search size={16} className="text-muted mr-2" />
                <input type="text" placeholder="TXN ID or User..." className="small border-none bg-transparent w-full" />
              </div>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Processor Date</th>
              <th>User / Entity</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(txn => (
              <tr key={txn.id} className="hover-bg-light">
                <td className="font-bold text-primary">{txn.id}</td>
                <td className="text-muted small">{txn.date}</td>
                <td>
                  <div className="d-flex align-center gap-2">
                    <User size={14} className="text-muted" />
                    <span className="font-semibold">{txn.user}</span>
                  </div>
                </td>
                <td className={`font-bold ${txn.amount > 0 ? 'text-dark' : 'text-error'}`}>
                  {txn.amount > 0 ? '+' : ''}{txn.amount.toFixed(2)}$
                </td>
                <td className="text-muted small">
                  <div className="d-flex align-center gap-2">
                    <CreditCard size={14} /> {txn.method}
                  </div>
                </td>
                <td>
                  <div className="d-flex align-center gap-1">
                    {txn.status === 'completed' && <CheckCircle2 size={14} className="text-success" />}
                    {txn.status === 'pending' && <Clock size={14} className="text-warning" />}
                    {txn.status === 'failed' && <AlertCircle size={14} className="text-error" />}
                    <span className={`text-capitalize font-semibold small ${txn.status === 'completed' ? 'text-success' : txn.status === 'pending' ? 'text-warning' : 'text-error'}`}>
                      {txn.status}
                    </span>
                  </div>
                </td>
                <td className="text-right">
                  <button className="btn-icon-sm text-muted"><FileText size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .bg-success-light { background: #F0FDF4; }
        .bg-warning-light { background: #FFFBEB; }
        .bg-info-light { background: #EFF6FF; }
        .btn-icon-sm { padding: 4px; border-radius: 8px; transition: all 0.2s; background: transparent; border: none; cursor: pointer; }
        .btn-icon-sm:hover { background: var(--color-background); }
      `}} />
    </div>
  );
};
