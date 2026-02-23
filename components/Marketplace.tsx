
import React from 'react';
import { Product, Brand, Category } from '../types';
import { Icons } from '../src/constants';

interface MarketplaceProps {
  products: Product[];
  brands: Brand[];
  categories: Category[];
  onOrder: (p: Product) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ products, brands, categories, onOrder }) => {
  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl group border border-slate-200">
        <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover group-hover:scale-105 transition duration-[5s]" alt="Banner" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-center px-12 text-white">
          <span className="inline-block px-3 py-1 bg-orange-500 rounded-lg text-[10px] font-bold uppercase tracking-widest mb-4">Official Dealership</span>
          <h1 className="text-5xl font-bold mb-4 tracking-tight leading-tight">Precision Engineered<br/><span className="text-orange-500">Fleet Solutions</span></h1>
          <p className="text-base text-slate-300 max-w-md font-medium leading-relaxed mb-8 opacity-90">Experience India's most advanced commercial vehicle acquisition platform with direct manufacturer fulfillment.</p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-orange-500 hover:text-white transition-all shadow-xl">Explore Catalog</button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all">Inventory Tracking</button>
          </div>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Authorized Brand Partners</h2>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">Direct Channel Partners</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
          {brands.map(b => (
            <div key={b.id} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-300 hover:shadow-lg transition-all flex flex-col items-center group cursor-pointer">
              <div className="h-12 w-24 relative mb-3">
                <img src={b.imageUrl} alt={b.name} className="w-full h-full object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-900">{b.name}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(p => {
          // Changed p.brandId to p.brand as per Product type definition and matching by id or name
          const brand = brands.find(b => b.id === p.brand || b.name === p.brand);
          return (
            <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="relative h-56 bg-slate-50 overflow-hidden">
                <img src={p.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition duration-[2s]" alt={p.name} />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-lg text-[10px] font-bold text-orange-600 shadow-sm uppercase tracking-widest border border-slate-100">MY {p.year}</span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">{p.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{brand?.name || p.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-500 tracking-tight">₹{(p.price / 100000).toFixed(1)}L</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mb-1">Payload</p>
                    <p className="text-xs font-bold text-slate-800">{p.specifications.payload}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mb-1">Engine</p>
                    <p className="text-xs font-bold text-slate-800 truncate px-1">{p.specifications.engine}</p>
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <button onClick={() => onOrder(p)} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-orange-500 transition-all shadow-lg active:scale-95">Reserve Asset</button>
                  <button className="p-3 bg-slate-100 text-slate-500 rounded-xl hover:text-orange-500 transition-all"><Icons.Enquiries /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Marketplace;