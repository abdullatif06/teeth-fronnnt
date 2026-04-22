import React, { useState } from 'react';
import { 
  Store, 
  Image as ImageIcon, 
  Layout, 
  Star, 
  Settings, 
  Eye, 
  Palette, 
  Package, 
  ShieldCheck, 
  ArrowRight,
  Plus,
  Trash2,
  Edit2
} from 'lucide-react';

export const StoreProfile = () => {
    const [storeInfo, setStoreInfo] = useState({
        name: "Global Dental Supplies",
        tagline: "Quality equipment for modern clinics",
        description: "Specializing in premium dental turbines, composite resins, and clinical furniture since 2014. We provide certified medical grade tools to practitioners across the region.",
        primaryColor: "#4F46E5",
        bannerUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
        logoUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=200"
    });

    const [featuredProducts] = useState([
        { id: 1, name: 'Premium Turbine X1', price: 580.00, image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=150' },
        { id: 2, name: 'Orthodontic Kit Pro', price: 1200.00, image: 'https://images.unsplash.com/photo-1447015237013-0e80b2786ddc?auto=format&fit=crop&q=80&w=150' }
    ]);

    return (
        <div className="w-full">
            <div className="d-flex justify-between align-center mb-8">
                <div>
                   <h1 className="mb-1">Storefront Customization</h1>
                   <p className="text-muted">Design how your dental clinic customers see your store profile</p>
                </div>
                <div className="d-flex gap-3">
                   <button className="btn-secondary d-flex align-center gap-2">
                      <Eye size={18} />
                      <span>Preview Store</span>
                   </button>
                   <button className="btn-primary d-flex align-center gap-2">
                      <Settings size={18} />
                      <span>Publish Changes</span>
                   </button>
                </div>
            </div>

            <div className="record-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) 420px' }}>
                <div className="d-flex flex-column gap-6">
                    {/* Visual Branding Section */}
                    <div className="glass-morphism rounded-3xl border bg-white shadow-sm overflow-hidden">
                        <div className="relative h-48 group">
                            <img src={storeInfo.bannerUrl} alt="Store Banner" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all d-flex align-center justify-center">
                                <button className="btn-secondary py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all font-bold d-flex align-center gap-2">
                                    <Plus size={16} /> Update Banner
                                </button>
                            </div>
                            <div className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-md x-small font-bold text-dark">
                                1200 x 300 Recommended
                            </div>
                        </div>
                        <div className="p-8 relative">
                            <div className="absolute" style={{ top: '-60px', left: '40px' }}>
                                <div className="relative group">
                                    <div className="w-32 h-32 rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-white">
                                        <img src={storeInfo.logoUrl} alt="Store Logo" className="w-full h-full object-cover" />
                                    </div>
                                    <button className="absolute -right-2 -bottom-2 p-2 bg-primary text-white rounded-full shadow-lg border-none cursor-pointer">
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="mt-20">
                                <div className="mb-8">
                                    <label className="x-small font-bold text-muted d-block mb-2">Public Store Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full p-4 bg-background border rounded-2xl font-bold h3 m-0" 
                                        defaultValue={storeInfo.name} 
                                        style={{ color: 'var(--color-dark)' }}
                                    />
                                </div>
                                <div className="mb-8">
                                    <label className="x-small font-bold text-muted d-block mb-2">Short Bio / Tagline</label>
                                    <input 
                                        type="text" 
                                        className="w-full p-4 bg-background border rounded-xl font-semibold" 
                                        defaultValue={storeInfo.tagline} 
                                    />
                                </div>
                                <div>
                                    <label className="x-small font-bold text-muted d-block mb-2">Full Store Description</label>
                                    <textarea 
                                        rows="4" 
                                        className="w-full p-4 bg-background border rounded-xl font-medium leading-relaxed" 
                                        defaultValue={storeInfo.description}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Featured Products Section */}
                    <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
                        <div className="d-flex justify-between align-center mb-6">
                            <h3 className="m-0 d-flex align-center gap-2">
                                <Star className="text-warning" size={22} fill="currentColor" />
                                Featured Collections
                            </h3>
                            <button className="btn-secondary py-2 px-4 rounded-xl small font-bold">Manage Products</button>
                        </div>
                        <div className="record-grid grid-2 gap-4">
                            {featuredProducts.map(p => (
                                <div key={p.id} className="p-4 rounded-2xl border bg-surface d-flex align-center gap-4 hover-highlight transition-all">
                                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shadow-sm" />
                                    <div className="flex-1">
                                        <div className="font-bold text-sm text-dark">{p.name}</div>
                                        <div className="text-primary font-bold text-sm">${p.price.toFixed(2)}</div>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="p-2 text-muted hover-text-error border-none bg-transparent cursor-pointer"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            ))}
                            <button className="border-2 border-dashed border-muted rounded-2xl p-4 d-flex align-center justify-center gap-2 opacity-60 hover:opacity-100 transition-all cursor-pointer bg-transparent">
                                <Plus size={18} />
                                <span className="font-bold small">Add Spotlight</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Design Settings */}
                <div className="d-flex flex-column gap-6">
                    <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
                        <h4 className="mb-6 d-flex align-center gap-2">
                            <Palette className="text-primary" size={20} />
                            Interface Theme
                        </h4>
                        <div className="mb-6">
                            <label className="x-small font-bold text-muted d-block mb-3">Primary Brand Color</label>
                            <div className="d-flex gap-3 flex-wrap">
                                {['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#EF4444'].map(color => (
                                    <button 
                                        key={color} 
                                        className="w-10 h-10 rounded-full border-2 cursor-pointer transition-all hover:scale-110"
                                        style={{ 
                                            backgroundColor: color, 
                                            borderColor: storeInfo.primaryColor === color ? 'white' : 'transparent',
                                            boxShadow: storeInfo.primaryColor === color ? '0 0 0 2px var(--color-primary)' : 'none'
                                        }}
                                    />
                                ))}
                                <button className="w-10 h-10 rounded-full border d-flex align-center justify-center bg-background text-muted">
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="x-small font-bold text-muted d-block mb-3">Shop Layout</label>
                            <div className="grid grid-2 gap-3">
                                <div className="p-3 rounded-xl border-2 border-primary bg-primary-light bg-opacity-10 cursor-pointer">
                                    <Layout size={18} className="text-primary mb-2" />
                                    <div className="font-bold small text-primary">Grid Modern</div>
                                </div>
                                <div className="p-3 rounded-xl border bg-surface hover-bg-light cursor-pointer opacity-50">
                                    <Package size={18} className="text-muted mb-2" />
                                    <div className="font-bold small text-muted">Compact List</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-morphism p-8 rounded-3xl border bg-white shadow-sm">
                        <h4 className="mb-6 d-flex align-center gap-2">
                            <ShieldCheck className="text-success" size={20} />
                            Store Policies
                        </h4>
                        <div className="d-flex flex-column gap-4">
                            <div className="p-4 rounded-xl border d-flex justify-between align-center">
                                <div className="font-bold small">Return Policy</div>
                                <div className="x-small font-bold text-success">30 Days Enabled</div>
                            </div>
                            <div className="p-4 rounded-xl border d-flex justify-between align-center">
                                <div className="font-bold small">Shipping Options</div>
                                <div className="x-small font-bold text-primary">Managed Shipping</div>
                            </div>
                            <button className="text-primary small font-bold border-none bg-transparent cursor-pointer hover-underline mt-2">
                                Edit Advanced Policies
                            </button>
                        </div>
                    </div>

                    <div className="p-8 rounded-3xl bg-dark text-white shadow-xl relative overflow-hidden">
                        <div className="relative" style={{ zIndex: 1 }}>
                            <h3 className="m-0 mb-2">Merchant Badge</h3>
                            <p className="small m-0 text-white text-opacity-70 mb-6 font-medium">Your store is currently ranked in the top 10% for shipping reliability.</p>
                            <button className="w-full py-3 bg-white text-dark border-none rounded-xl font-bold shadow-lg d-flex align-center justify-center gap-2">
                                Share Profile <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="absolute" style={{ right: '-20px', bottom: '-20px', opacity: 0.1, zIndex: 0 }}>
                            <Store size={120} />
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .h-48 { height: 12rem; }
                .w-32 { width: 8rem; }
                .h-32 { height: 8rem; }
                .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
                .translate-y-4 { transform: translateY(1rem); }
                .group-hover\\:translate-y-0 { transform: translateY(0); }
                .bg-background { background: #F8FAFC; }
                .hover-highlight:hover { background: white; shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); border-color: var(--color-primary); }
                .leading-relaxed { line-height: 1.625; }
                .bg-dark { background: #0F172A; }
                .x-small { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; }
                .bg-primary-light { background: #EEF2FF; }
            `}} />
        </div>
    );
};
