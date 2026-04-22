import React, { useState } from 'react';
import { 
  Package, 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  CreditCard, 
  User, 
  DollarSign, 
  ArrowUpRight,
  Download,
  Search,
  ChevronRight,
  MoreVertical
} from 'lucide-react';

export const AdminOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const orders = [
    {
      id: 'ORD-77291',
      customer: 'Dr. Sarah Ahmed',
      merchant: 'Global Dental',
      items: [
        { name: 'Composite Resin Kit', qty: 2, price: 150 },
        { name: 'Surgical Drills', qty: 1, price: 400 }
      ],
      total: 700.00,
      status: 'shipped',
      date: '2026-04-22',
      payment: 'Credit Card',
      shipping: 'Express Delivery - Plot 4, Street 5, Amman'
    },
    {
      id: 'ORD-77292',
      customer: 'Dr. John Smith',
      merchant: 'OrthoTech',
      items: [
        { name: 'Braces Set (Metal)', qty: 10, price: 80 }
      ],
      total: 800.00,
      status: 'processing',
      date: '2026-04-22',
      payment: 'Bank Transfer',
      shipping: 'Standard Shipping - Clinic B, Dubai'
    },
    {
      id: 'ORD-77293',
      customer: 'Jane Doe',
      merchant: 'SmileEquip',
      items: [
        { name: 'Teeth Whitening Home Kit', qty: 1, price: 45 }
      ],
      total: 45.00,
      status: 'delivered',
      date: '2026-04-21',
      payment: 'Card on Delivery',
      shipping: 'Home Address - Apt 12, Riyadh'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing': return <Clock size={16} className="text-warning" />;
      case 'shipped': return <Truck size={16} className="text-primary" />;
      case 'delivered': return <CheckCircle2 size={16} className="text-success" />;
      case 'cancelled': return <XCircle size={16} className="text-error" />;
      default: return null;
    }
  };

  const filteredOrders = activeTab === 'all' ? orders : orders.filter(o => o.status === activeTab);

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Sales & Orders</h1>
          <p className="text-muted">Monitor marketplace transactions and logistics</p>
        </div>
        <button className="btn-secondary d-flex align-center gap-2">
          <Download size={18} />
          <span>Export Reports</span>
        </button>
      </div>

      {/* Analytics Highlights */}
      <div className="record-grid grid-3 mb-8">
        <div className="glass-morphism p-6 rounded-2xl border shadow-sm">
          <div className="d-flex justify-between mb-4">
            <div className="p-3 rounded-xl bg-primary-light text-primary"><DollarSign size={24} /></div>
            <span className="text-success small font-bold d-flex align-center gap-1">
              +12% <ArrowUpRight size={14} />
            </span>
          </div>
          <div className="text-muted small uppercase font-bold mb-1">Daily Revenue</div>
          <div className="font-bold h2 m-0">$1,545.00</div>
        </div>
        
        <div className="glass-morphism p-6 rounded-2xl border shadow-sm">
          <div className="d-flex justify-between mb-4">
            <div className="p-3 rounded-xl" style={{ background: '#EBF4FF', color: '#1A56DB' }}><ShoppingBag size={24} /></div>
            <span className="text-success small font-bold d-flex align-center gap-1">
              +5% <ArrowUpRight size={14} />
            </span>
          </div>
          <div className="text-muted small uppercase font-bold mb-1">Order Volume</div>
          <div className="font-bold h2 m-0">48 Items</div>
        </div>

        <div className="glass-morphism p-6 rounded-2xl border shadow-sm">
          <div className="d-flex justify-between mb-4">
            <div className="p-3 rounded-xl text-warning" style={{ background: '#FFFBEB' }}><Truck size={24} /></div>
          </div>
          <div className="text-muted small uppercase font-bold mb-1">In Transit</div>
          <div className="font-bold h2 m-0">12 Shipments</div>
        </div>
      </div>

      {/* Order Management Table */}
      <div className="admin-container bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-4 border-bottom d-flex justify-between align-center">
          <div className="d-flex gap-2">
            {['all', 'processing', 'shipped', 'delivered'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${activeTab === tab ? 'bg-primary text-white' : 'hover-bg-light text-muted'}`}
                style={{ 
                  backgroundColor: activeTab === tab ? 'var(--color-primary)' : 'transparent',
                  color: activeTab === tab ? 'white' : 'inherit'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="d-flex align-center px-3 bg-background rounded-lg border" style={{ width: '250px', height: '36px' }}>
            <Search size={16} className="text-muted mr-2" />
            <input type="text" placeholder="Find order ID..." className="small border-none bg-transparent w-full" />
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover-bg-light cursor-pointer" onClick={() => setSelectedOrder(order)}>
                <td className="font-bold text-primary">{order.id}</td>
                <td>
                  <div className="d-flex align-center gap-2">
                    <User size={14} className="text-muted" />
                    <div>
                      <div className="font-semibold text-sm">{order.customer}</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>via {order.payment}</div>
                    </div>
                  </div>
                </td>
                <td className="font-bold text-dark">${order.total.toFixed(2)}</td>
                <td>
                  <div className="d-flex align-center gap-2 px-3 py-1 rounded-full bg-light border w-fit">
                    {getStatusIcon(order.status)}
                    <span className="text-capitalize small font-semibold">{order.status}</span>
                  </div>
                </td>
                <td className="text-muted small">{order.date}</td>
                <td className="text-right"><MoreVertical size={18} className="text-muted" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in" style={{ maxWidth: '600px' }}>
            <div className="d-flex justify-between align-center mb-6 pb-4 border-bottom">
              <div>
                <h2 className="mb-0">Order {selectedOrder.id}</h2>
                <div className="text-muted small">Placed on {selectedOrder.date}</div>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="btn-icon"
              ><XCircle size={24} /></button>
            </div>

            <div className="grid-2 gap-8 mb-8">
              <div>
                <h5 className="text-muted uppercase small mb-3">Customer Info</h5>
                <div className="font-semibold">{selectedOrder.customer}</div>
                <div className="text-muted small">{selectedOrder.payment}</div>
              </div>
              <div>
                <h5 className="text-muted uppercase small mb-3">Shipping Details</h5>
                <div className="small font-medium">{selectedOrder.shipping}</div>
              </div>
            </div>

            <h5 className="text-muted uppercase small mb-3">Line Items</h5>
            <div className="bg-background rounded-xl p-4 mb-8">
              {selectedOrder.items.map((item, i) => (
                <div key={i} className="d-flex justify-between align-center mb-3">
                  <div className="d-flex align-center gap-3">
                    <div className="p-2 bg-white rounded-lg border text-primary"><Package size={18} /></div>
                    <div>
                      <div className="font-bold text-sm">{item.name}</div>
                      <div className="text-muted small">Qty: {item.qty}</div>
                    </div>
                  </div>
                  <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
              <div className="border-top pt-4 mt-4 d-flex justify-between align-center">
                <span className="font-bold">Total Amount</span>
                <span className="h3 font-bold text-primary">${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="d-flex gap-3">
              <button className="btn-primary flex-1 py-3 d-flex align-center justify-center gap-2">
                <Truck size={18} />
                <span>Update tracking</span>
              </button>
              <button className="btn-secondary px-6">Generate Invoice</button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .small { font-size: 0.8rem; }
        .h2 { font-size: 1.75rem; letter-spacing: -0.02em; }
        .h3 { font-size: 1.25rem; }
        .border-bottom { border-bottom: 1px solid var(--color-border); }
        .border-top { border-top: 1px solid var(--color-border); }
        .hover-bg-light:hover { background-color: var(--color-background); }
      `}} />
    </div>
  );
};
