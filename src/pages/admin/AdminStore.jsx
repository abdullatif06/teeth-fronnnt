import React, { useState } from 'react';
import { 
  Package, 
  Tag, 
  Layers, 
  AlertTriangle, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Filter,
  Eye,
  ArrowUpDown,
  Building2,
  DollarSign
} from 'lucide-react';

export const AdminStore = () => {
  const [viewMode, setViewMode] = useState('grid');

  const products = [
    {
      id: 'PRD-001',
      name: 'Composite Resin Kit',
      category: 'Materials',
      merchant: 'Global Dental',
      price: 150.00,
      stock: 45,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'PRD-002',
      name: 'Wireless Curing Light',
      category: 'Equipment',
      merchant: 'SmileEquip Co.',
      price: 299.00,
      stock: 8,
      status: 'low_stock',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'PRD-003',
      name: 'Orthodontic Brackets',
      category: 'Orthodontics',
      merchant: 'OrthoTech',
      price: 12.50,
      stock: 500,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1513412803932-a39a4d4993aa?auto=format&fit=crop&q=80&w=200'
    }
  ];

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Marketplace Inventory</h1>
          <p className="text-muted">Monitor product listings, stock health, and merchant catalog performance</p>
        </div>
        <div className="d-flex gap-3">
          <button className="btn-secondary d-flex align-center gap-2">
            <Layers size={18} />
            <span>Categories</span>
          </button>
          <button className="btn-primary d-flex align-center gap-2">
            <Plus size={18} />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Inventory Pulse */}
      <div className="record-grid grid-3 mb-8">
        <div className="glass-morphism p-6 rounded-2xl border d-flex justify-between align-center">
          <div>
            <div className="text-muted small font-bold uppercase mb-1">Total SKU</div>
            <div className="h3 font-bold m-0">1,240</div>
          </div>
          <div className="p-3 bg-primary-light text-primary rounded-xl"><Package size={24} /></div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl border d-flex justify-between align-center">
          <div>
            <div className="text-muted small font-bold uppercase mb-1">Low Stock Alerts</div>
            <div className="h3 font-bold m-0 text-warning">14 Items</div>
          </div>
          <div className="p-3 bg-warning-light text-warning rounded-xl"><AlertTriangle size={24} /></div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl border d-flex justify-between align-center">
          <div>
            <div className="text-muted small font-bold uppercase mb-1">Top Merchant</div>
            <div className="h4 font-bold m-0">Global Dental</div>
          </div>
          <div className="p-3 bg-info-light text-info rounded-xl"><Building2 size={24} /></div>
        </div>
      </div>

      <div className="admin-container bg-white rounded-2xl border shadow-sm">
        <div className="p-4 border-bottom d-flex justify-between align-center">
          <div className="d-flex align-center gap-4">
            <div className="d-flex align-center px-3 bg-background rounded-lg border" style={{ width: '300px', height: '38px' }}>
              <Search size={16} className="text-muted mr-2" />
              <input type="text" placeholder="Search by name, SKU or merchant..." className="small border-none bg-transparent w-full" />
            </div>
            <select className="px-4 py-2 bg-white border rounded-lg small font-bold">
              <option>All Categories</option>
              <option>Materials</option>
              <option>Equipment</option>
            </select>
          </div>
          <div className="d-flex border rounded-lg overflow-hidden">
             <button onClick={() => setViewMode('grid')} className={`p-2 px-3 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-white text-muted hover-bg-light'}`} style={{ border: 'none' }}><Layers size={18} /></button>
             <button onClick={() => setViewMode('list')} className={`p-2 px-3 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-white text-muted hover-bg-light'}`} style={{ border: 'none' }}><Search size={18} /></button>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Category</th>
              <th>Merchant</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="hover-bg-light">
                <td style={{ minWidth: '250px' }}>
                  <div className="d-flex align-center gap-3">
                    <img src={product.image} alt="" className="rounded-lg object-cover" style={{ width: '48px', height: '48px' }} />
                    <div>
                      <div className="font-bold text-sm text-dark">{product.name}</div>
                      <div className="text-muted x-small">{product.id}</div>
                    </div>
                  </div>
                </td>
                <td><span className="px-2 py-1 bg-surface border rounded text-xs font-bold text-muted uppercase">{product.category}</span></td>
                <td className="text-sm font-semibold">{product.merchant}</td>
                <td className="font-bold">${product.price.toFixed(2)}</td>
                <td>
                  <div className={`font-semibold ${product.stock < 10 ? 'text-warning' : 'text-dark'}`}>{product.stock} units</div>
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
        .x-small { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; }
        .btn-icon-sm { padding: 6px; border-radius: 8px; transition: all 0.2s; background: transparent; border: none; cursor: pointer; }
        .btn-icon-sm:hover { background: var(--color-background); }
        .object-cover { object-fit: cover; }
        .text-xs { font-size: 0.7rem; }
      `}} />
    </div>
  );
};
