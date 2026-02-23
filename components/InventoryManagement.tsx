
import React, { useState, useEffect } from 'react';
import { Product, VehicleType, Brand, Model } from '../types';
import { Icons, BRANDS, MODELS, VEHICLE_TYPES } from '../src/constants';
import { Api } from '../services/api';

interface InventoryProps {
  products: Product[];
  onAdd: (p: Product) => void;
  onUpdate: (id: string, p: Partial<Product>) => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
}

const InventoryManagement: React.FC<InventoryProps> = ({ products, onAdd, onUpdate, onDelete, isAdmin }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [type, setType] = useState<VehicleType>('CAR');
  const [brand, setBrand] = useState<string>('');
  const [model, setModel] = useState<string>('');
  const [price, setPrice] = useState<number>(0);
  const [year, setYear] = useState<number>(2024);
  // Fixed: yardLocation renamed to yardId to align with Product interface definition
  const [yardId, setYardId] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');

  // Dropdown Lists
  const availableBrands = Api.vehicles.getBrandsByType(type);
  const availableModels = Api.vehicles.getModelsByBrand(brand);

  // Sync brand when type changes
  useEffect(() => {
    if (availableBrands.length > 0) setBrand(availableBrands[0].name);
    else setBrand('');
  }, [type]);

  // Sync model when brand changes
  useEffect(() => {
    if (availableModels.length > 0) setModel(availableModels[0].name);
    else setModel('');
  }, [brand]);

  const handleSave = () => {
    const selectedModel = Api.vehicles.getModelDetails(model);
    const finalName = `${brand} ${model}`;
    
    // Fixed: Using yardId instead of yardLocation as yardLocation is not a property of Product
    const payload: Partial<Product> = {
      name: finalName,
      type,
      brand,
      model,
      price,
      year,
      yardId,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
      specifications: {
        engine: selectedModel?.defaultSpecs?.engine || 'N/A',
        fuelType: selectedModel?.defaultSpecs?.fuelType || 'Petrol',
        payload: selectedModel?.defaultSpecs?.payload || 'N/A',
        transmission: 'Manual'
      }
    };

    if (editingId) {
      onUpdate(editingId, payload);
      setEditingId(null);
    } else {
      // Fixed: Ensure mandatory description field from Product interface is provided
      const newProduct: Product = {
        ...payload as any,
        id: 'p' + (Date.now() % 10000),
        stock: 1,
        sellerId: 'admin',
        description: `Certified pre-owned ${finalName} in excellent condition.`,
        isApproved: true,
        documents: { rcStatus: 'VALID', insuranceStatus: 'PENDING' },
      };
      onAdd(newProduct);
    }
    
    setShowAdd(false);
    resetForm();
  };

  const resetForm = () => {
    setType('CAR');
    setPrice(0);
    setYear(2024);
    setYardId('');
    setImageUrl('');
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setType(p.type);
    setBrand(p.brand);
    setModel(p.model);
    setPrice(p.price);
    setYear(p.year);
    // Fixed: Renamed from yardLocation to yardId to fix property access error
    setYardId(p.yardId);
    setImageUrl(p.imageUrl);
    setShowAdd(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Fleet Master</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Hierarchical Asset Registry</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => { setShowAdd(true); setEditingId(null); }}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> Add Fleet Asset
          </button>
        )}
      </div>

      {showAdd && (
        <div className="bg-white p-10 rounded-[40px] border-2 border-slate-200 shadow-2xl animate-in slide-in-from-top-4">
          <h3 className="text-xl font-black uppercase mb-8 text-black">{editingId ? 'Modify Fleet Asset' : 'New System Registration'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Hierarchical Dropdowns */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">1. Vehicle Category</label>
              <select 
                className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-black outline-none text-sm font-bold transition-all" 
                value={type} 
                onChange={e => setType(e.target.value as VehicleType)}
              >
                {Object.values(VEHICLE_TYPES).filter(type => type !== VEHICLE_TYPES.ALL).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">2. Manufacturer (Brand)</label>
              <select 
                className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-black outline-none text-sm font-bold transition-all" 
                value={brand} 
                onChange={e => setBrand(e.target.value)}
              >
                {availableBrands.length > 0 ? (
                  availableBrands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)
                ) : (
                  <option value="">No Brands Configured</option>
                )}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">3. System Model</label>
              <select 
                className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-black outline-none text-sm font-bold transition-all" 
                value={model} 
                onChange={e => setModel(e.target.value)}
              >
                {availableModels.length > 0 ? (
                  availableModels.map(m => <option key={m.id} value={m.name}>{m.name}</option>)
                ) : (
                  <option value="">Generic Model</option>
                )}
              </select>
            </div>

            {/* Other Fields */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Valuation (INR)</label>
              <input type="number" placeholder="e.g. 4500000" className="w-full p-4 bg-slate-50 rounded-2xl outline-none border-2 border-transparent focus:border-black text-sm font-bold" value={price} onChange={e => setPrice(Number(e.target.value))} />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Manufacturing Year</label>
              <select className="w-full p-4 bg-slate-50 rounded-2xl outline-none border-2 border-transparent focus:border-black text-sm font-bold" value={year} onChange={e => setYear(Number(e.target.value))}>
                {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Yard Node Assignment</label>
              {/* Fixed: Renamed internal state from yardLocation to yardId */}
              <input type="text" placeholder="e.g. y1" className="w-full p-4 bg-slate-50 rounded-2xl outline-none border-2 border-transparent focus:border-black text-sm font-bold" value={yardId} onChange={e => setYardId(e.target.value)} />
            </div>
          </div>

          <div className="mt-10 flex gap-4">
             <button onClick={handleSave} className="px-10 py-4 bg-black text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-[#ed1c24] transition-all">
               {editingId ? 'Update Master Node' : 'Initialize Asset Node'}
             </button>
             <button onClick={() => setShowAdd(false)} className="px-10 py-4 bg-slate-100 text-slate-400 rounded-2xl text-xs font-black uppercase tracking-[0.2em]">Abort</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-white/50 text-[10px] font-black uppercase tracking-[0.2em]">
            <tr>
              <th className="px-8 py-6">Identity / Heritage</th>
              <th className="px-8 py-6">Model Classification</th>
              <th className="px-8 py-6">Logistics</th>
              <th className="px-8 py-6">Market Value</th>
              <th className="px-8 py-6 text-right">Ops</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-bold">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/80 transition-all group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-[#ed1c24] uppercase tracking-widest mb-1">
                      {p.type}
                    </span>
                    <span className="text-sm font-black text-black uppercase">{p.brand}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shadow-inner">
                      <img src={p.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-black">{p.model}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">MY {p.year}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  {/* Fixed: Use yardId as yardLocation property does not exist on Product */}
                  <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{p.yardId}</p>
                </td>
                <td className="px-8 py-6">
                  <p className="text-sm font-black text-black">
                    {p.price >= 100000 ? `₹${(p.price / 100000).toFixed(1)}L` : `₹${(p.price / 1000).toFixed(0)}k`}
                  </p>
                </td>
                <td className="px-8 py-6">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isAdmin && (
                      <button onClick={() => startEdit(p)} className="p-3 bg-slate-100 rounded-2xl hover:bg-black hover:text-[#ffcb05] transition-all"><Icons.Edit /></button>
                    )}
                    {isAdmin && (
                      <button onClick={() => onDelete(p.id)} className="p-3 bg-red-50 text-[#ed1c24] rounded-2xl hover:bg-[#ed1c24] hover:text-white transition-all"><Icons.Delete /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryManagement;
