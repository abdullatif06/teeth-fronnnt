import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Package, 
  DollarSign, 
  TrendingUp, 
  BarChart3, 
  ArrowUpRight, 
  Users,
  Clock,
  ChevronRight,
  Plus
} from 'lucide-react';

export const MerchantOverview = () => {
  const [stats] = useState({
    totalSales: 45200.00,
    activeOrders: 28,
    productsListed: 142,
    customerGrowth: 15.4
  });

  const recentOrders = [
    { id: 'ORD-8821', product: 'Composite Resin Kit', customer: 'Dr. Sarah Ahmed', date: '21 Apr 2026', total: 450.00, status: 'Processing' },
    { id: 'ORD-8822', product: 'Wireless Curing Light', customer: 'Ahmad Mustafa', date: '21 Apr 2026', total: 299.00, status: 'Shipped' },
    { id: 'ORD-8823', product: 'Orthodontic Brackets', customer: 'Dr. John Smith', date: '20 Apr 2026', total: 1200.00, status: 'Delivered' }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Merchant Hub</h1>
          <p className="text-muted">Manage your inventory and track order fulfillment performance</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <Plus size={18} />
          <span>Listing Product</span>
        </button>
      </div>

      {/* Merchant Analytics HUD */}
      <div className="record-grid grid-4 mb-8">
        <div className="glass-morphism p-6 rounded-2xl border bg-white relative overflow-hidden">
           <div className="d-flex justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary-light text-primary"><DollarSign size={24} /></div>
              <span className="text-success small font-bold d-flex align-center gap-1">+24% <ArrowUpRight size={14} /></span>
           </div>
           <div className="text-muted small font-bold uppercase mb-1">Lifetime Revenue</div>
           <div className="h2 font-bold m-0 text-dark">${stats.totalSales.toLocaleString()}</div>
        </div>

        <div className="glass-morphism p-6 rounded-2xl border bg-white">
           <div className="p-3 rounded-xl bg-info-light text-info d-inline-block mb-4"><ShoppingBag size={24} /></div>
           <div className="text-muted small font-bold uppercase mb-1">Active Orders</div>
           <div className="h2 font-bold m-0 text-dark">{stats.activeOrders}</div>
        </div>

        <div className="glass-morphism p-6 rounded-2xl border bg-white">
           <div className="p-3 rounded-xl bg-surface-light text-muted d-inline-block mb-4"><Package size={24} /></div>
           <div className="text-muted small font-bold uppercase mb-1">Listed Products</div>
           <div className="h2 font-bold m-0 text-dark">{stats.productsListed}</div>
        </div>

        <div className="glass-morphism p-6 rounded-2xl border bg-white">
           <div className="p-3 rounded-xl bg-success-light text-success d-inline-block mb-4"><Users size={24} /></div>
           <div className="text-muted small font-bold uppercase mb-1">Repeat Rate</div>
           <div className="h2 font-bold m-0 text-dark">{stats.customerGrowth}%</div>
        </div>
      </div>

      <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1.5fr) 1fr' }}>
         <div className="admin-container bg-white rounded-2xl border shadow-sm h-fit">
            <div className="p-5 border-bottom d-flex justify-between align-center">
              <h3 className="m-0 d-flex align-center gap-2">
                <Clock className="text-primary" size={20} />
                Recent Orders
              </h3>
              <button className="text-primary small font-bold bg-transparent border-none cursor-pointer hover-underline">All Orders</button>
            </div>
            <table className="admin-table">
               <thead>
                  <tr>
                    <th>Order Details</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
               </thead>
               <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} className="hover-bg-light">
                      <td>
                        <div className="font-bold text-sm text-dark">{order.product}</div>
                        <div className="x-small text-muted">{order.id}</div>
                      </td>
                      <td>
                        <div className="font-semibold text-sm">{order.customer}</div>
                        <div className="x-small text-muted">{order.date}</div>
                      </td>
                      <td className="font-bold">${order.total.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${order.status === 'Processing' ? 'badge-info' : order.status === 'Shipped' ? 'badge-warning' : 'badge-success'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="text-right"><ChevronRight size={18} className="text-muted" /></td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>

         <div className="glass-morphism p-8 rounded-2xl border bg-white shadow-sm h-fit" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)', color: 'white' }}>
            <h3 className="m-0 mb-6 text-white d-flex align-center gap-2 font-bold">
               <TrendingUp size={22} className="text-info" />
               Sales Performance
            </h3>
            
            <div className="d-flex flex-column gap-6">
               {[
                 { label: 'Avg Order Value', value: '$180.00', trend: 5.2 },
                 { label: 'Conversion Rate', value: '4.8%', trend: 1.2 },
                 { label: 'Stock Health', value: '92%', trend: -0.4 }
               ].map((metric, i) => (
                 <div key={i} className="p-5 rounded-2xl bg-white bg-opacity-5 border border-white border-opacity-10">
                    <div className="text-white text-opacity-60 x-small mb-1">{metric.label}</div>
                    <div className="d-flex justify-between align-center">
                       <div className="h3 font-bold m-0">{metric.value}</div>
                       <div className={`small font-bold ${metric.trend > 0 ? 'text-success' : 'text-error'}`}>
                          {metric.trend > 0 ? '+' : ''}{metric.trend}%
                       </div>
                    </div>
                 </div>
               ))}
            </div>

            <button className="w-full mt-8 py-4 bg-primary text-white border-none rounded-xl font-bold shadow-xl cursor-pointer hover:bg-opacity-90 transition-all">
               Generate Inventory Report
            </button>
         </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .h2 { font-size: 1.8rem; letter-spacing: -0.02em; }
        .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
        .bg-primary-light { background: #EEF2FF; }
        .bg-info-light { background: #F0F9FF; }
        .bg-surface-light { background: #F8FAFC; }
        .bg-success-light { background: #F0FDF4; }
      `}} />
    </div>
  );
};
