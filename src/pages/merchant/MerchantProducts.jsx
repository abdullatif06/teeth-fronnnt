import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Package, 
  Tag, 
  AlertTriangle,
  Eye,
  Layers,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

export const MerchantProducts = () => {
  const [viewMode, setViewMode] = useState('list');

  const products = [
    { id: 'SKU-7701', name: 'Premium Dental Mirror Set', category: 'Hand Tools', price: 45.00, stock: 124, status: 'active', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=150' },
    { id: 'SKU-7702', name: 'High-Speed Turbine Handpiece', category: 'Equipment', price: 580.00, stock: 12, status: 'low_stock', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=150' },
    { id: 'SKU-7703', name: 'Disposable Syringe (Box of 100)', category: 'Disposables', price: 15.00, stock: 850, status: 'active', image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=150' }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Product Inventory</h1>
          <p className="text-muted">Maintain your equipment catalogue and update market availability</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2">
          <Plus size={18} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="record-grid grid-3 mb-8">
        <div className="glass-morphism p-6 rounded-2xl border bg-white d-flex justify-between align-center">
           <div>
              <div className="text-muted small font-bold uppercase mb-1">Active Listings</div>
              <div className="h3 font-bold m-0 text-dark">142</div>
           </div>
           <div className="p-3 bg-primary-light text-primary rounded-xl"><Layers size={24} /></div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl border bg-white d-flex justify-between align-center">
           <div>
              <div className="text-muted small font-bold uppercase mb-1">Low Stock SKU</div>
              <div className="h3 font-bold m-0 text-warning">8 Items</div>
           </div>
           <div className="p-3 bg-warning-light text-warning rounded-xl"><AlertTriangle size={24} /></div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl border bg-white d-flex justify-between align-center">
           <div>
              <div className="text-muted small font-bold uppercase mb-1">Total Inventory Value</div>
              <div className="h3 font-bold m-0 text-success">$84,200</div>
           </div>
           <div className="p-3 bg-success-light text-success rounded-xl"><Tag size={24} /></div>
        </div>
      </div>

      <div className="admin-container bg-white rounded-2xl border shadow-sm">
        <div className="p-4 border-bottom d-flex justify-between align-center px-6">
           <div className="d-flex align-center gap-4">
              <div className="d-flex align-center px-3 bg-background rounded-xl border" style={{ width: '320px', height: '42px' }}>
                  <Search size={16} className="text-muted mr-2" />
                  <input type="text" placeholder="Search by name, SKU or brand..." className="small border-none bg-transparent w-full" />
              </div>
              <select className="px-4 py-2 bg-white border rounded-lg small font-bold">
                  <option>All Categories</option>
                  <option>Hand Tools</option>
                  <option>Equipment</option>
              </select>
           </div>
           <div className="d-flex gap-2">
              <button className="btn-icon-sm border"><Filter size={18} className="text-muted" /></button>
              <button className="btn-icon-sm border"><MoreVertical size={18} className="text-muted" /></button>
           </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock Level</th>
              <th>Status</th>
              <th className="text-right">Manage</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="hover-bg-light">
                <td>
                   <div className="d-flex align-center gap-3">
                      <img src={product.image} alt="" className="rounded-lg object-cover" style={{ width: '44px', height: '44px' }} />
                      <div>
                         <div className="font-bold text-sm text-dark">{product.name}</div>
                         <div className="x-small font-bold text-muted">{product.id}</div>
                      </div>
                   </div>
                </td>
                <td><span className="px-2 py-1 bg-surface border rounded text-xs font-bold text-muted uppercase">{product.category}</span></td>
                <td className="font-bold text-dark">${product.price.toFixed(2)}</td>
                <td>
                   <div className={`font-semibold d-flex align-center gap-2 ${product.stock < 20 ? 'text-warning' : 'text-dark'}`}>
                      <Package size={14} className="text-muted" /> {product.stock} units
                   </div>
                </td>
                <td>
                   <span className={`badge ${product.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                    {product.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="text-right">
                   <div className="d-flex justify-end gap-1">
                      <button className="btn-icon-sm text-primary"><Edit3 size={18} /></button>
                      <button className="btn-icon-sm text-error"><Trash2 size={18} /></button>
                      <button className="btn-icon-sm text-muted"><Eye size={18} /></button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .h3 { font-size: 1.4rem; letter-spacing: -0.01em; }
        .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
        .bg-primary-light { background: #EEF2FF; }
        .bg-warning-light { background: #FFFBEB; }
        .bg-success-light { background: #F0FDF4; }
        .object-cover { object-fit: cover; }
        .btn-icon-sm { padding: 6px; border-radius: 8px; cursor: pointer; border: 1px solid transparent; background: transparent; transition: all 0.2s; }
        .btn-icon-sm:hover { background: var(--color-background); border-color: var(--color-border); }
      `}} />
    </div>
  );
};
