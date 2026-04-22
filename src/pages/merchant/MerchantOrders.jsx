import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  ExternalLink,
  User,
  MapPin,
  Calendar
} from 'lucide-react';

export const MerchantOrders = () => {
  const [filter, setFilter] = useState('all');

  const orders = [
    {
      id: 'ORD-5501',
      customer: 'Dr. Ahmad Mustafa',
      date: '2026-04-22',
      items: 3,
      total: 850.00,
      status: 'pending',
      method: 'Express Delivery'
    },
    {
      id: 'ORD-5502',
      customer: 'Smile Dental Clinic',
      date: '2026-04-22',
      items: 12,
      total: 2450.00,
      status: 'shipped',
      method: 'Standard Cargo'
    },
    {
      id: 'ORD-5503',
      customer: 'Dr. Laila Hassan',
      date: '2026-04-21',
      items: 1,
      total: 120.00,
      status: 'delivered',
      method: 'Local Pickup'
    }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Order Fulfillment</h1>
          <p className="text-muted">Process shipments and manage customer purchases</p>
        </div>
        <button className="btn-secondary d-flex align-center gap-2">
          <Download size={18} />
          <span>Export Manifest</span>
        </button>
      </div>

      <div className="admin-container bg-white rounded-2xl border shadow-sm h-fit">
        <div className="p-5 border-bottom d-flex justify-between align-center">
            <div className="d-flex gap-4">
              {['all', 'pending', 'processing', 'shipped', 'delivered'].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`small font-bold capitalize transition-all ${filter === t ? 'text-primary' : 'text-muted hover-text-dark'}`}
                  style={{ borderBottom: filter === t ? '2px solid var(--color-primary)' : '2px solid transparent', paddingBottom: '4px', background: 'none' }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="d-flex align-center px-3 bg-background rounded-xl border" style={{ width: '280px', height: '40px' }}>
                <Search size={16} className="text-muted mr-2" />
                <input type="text" placeholder="Order # or Customer..." className="small border-none bg-transparent w-full" />
            </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer / Institution</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total Value</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="hover-bg-light">
                <td className="font-mono font-bold text-primary">{order.id}</td>
                <td>
                   <div className="d-flex align-center gap-2 font-semibold">
                      <User size={14} className="text-muted" />
                      {order.customer}
                   </div>
                </td>
                <td className="text-muted text-sm">{order.date}</td>
                <td className="font-semibold text-sm">{order.items} items</td>
                <td className="font-bold">${order.total.toFixed(2)}</td>
                <td>
                   <div className="d-flex align-center gap-2">
                      {order.status === 'delivered' ? <CheckCircle2 size={16} className="text-success" /> : <Clock size={16} className="text-warning" />}
                      <span className={`badge ${order.status === 'delivered' ? 'badge-success' : order.status === 'shipped' ? 'badge-info' : 'badge-warning'}`}>
                        {order.status}
                      </span>
                   </div>
                </td>
                <td className="text-right">
                   <div className="d-flex justify-end gap-1">
                      <button className="btn-icon-sm text-primary"><Truck size={18} /></button>
                      <button className="btn-icon-sm text-muted"><ExternalLink size={18} /></button>
                      <button className="btn-icon-sm text-muted"><MoreVertical size={18} /></button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .btn-icon-sm { padding: 6px; border-radius: 8px; cursor: pointer; border: none; background: transparent; transition: all 0.2s; }
        .btn-icon-sm:hover { background: var(--color-background); }
      `}} />
    </div>
  );
};
