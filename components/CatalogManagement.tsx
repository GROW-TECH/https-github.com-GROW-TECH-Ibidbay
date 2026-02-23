
import React, { useState, useEffect } from 'react';
import { Brand, Model, VehicleType } from '../types';
import { Api } from '../services/api';
import { Icons, VEHICLE_TYPES } from '../src/constants';

interface CatalogProps {
  isAdmin: boolean;
}

const CatalogManagement: React.FC<CatalogProps> = ({ isAdmin }) => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [activeView, setActiveView] = useState<'BRANDS' | 'MODELS'>('BRANDS');

  useEffect(() => {
    const loadData = async () => {
      const [b, m] = await Promise.all([
        Api.catalog.brands.list(),
        Api.catalog.models.list()
      ]);
      setBrands(b);
      setModels(m);
    };
    loadData();
  }, []);

  const [newBrand, setNewBrand] = useState<Partial<Brand>>({ category: 'CAR' });
  const [newModel, setNewModel] = useState<Partial<Model>>({});

  const handleAddBrand = async () => {
    if (!newBrand.name) return;
    const b: Brand = {
      id: 'brand-' + Date.now(),
      name: newBrand.name,
      category: newBrand.category as VehicleType
    };
    try {
      const updated = await Api.catalog.brands.add(b);
      setBrands(updated);
      setNewBrand({ category: 'CAR' });
      alert("Brand added successfully!");
    } catch (error: any) {
      alert(`Failed to add brand: ${error.message}`);
    }
  };

  const handleAddModel = async () => {
    if (!newModel.name || !newModel.brandId) return;
    const m: Model = {
      id: 'model-' + Date.now(),
      brandId: newModel.brandId,
      name: newModel.name,
      defaultSpecs: { engine: 'N/A', fuelType: 'Petrol' }
    };
    try {
      const updated = await Api.catalog.models.add(m);
      setModels(updated);
      setNewModel({});
      alert("Model added successfully!");
    } catch (error: any) {
      alert(`Failed to add model: ${error.message}`);
    }
  };

  const deleteBrand = async (id: string) => {
    setBrands(await Api.catalog.brands.delete(id));
  };

  const deleteModel = async (id: string) => {
    setModels(await Api.catalog.models.delete(id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Hierarchy Master</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Manage Vehicle Types, Brands & Models</p>
        </div>
      </header>

      <div className="bg-slate-100 p-1 rounded-2xl flex w-fit border border-slate-200">
        <button onClick={() => setActiveView('BRANDS')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'BRANDS' ? 'bg-white text-black shadow-md' : 'text-slate-400'}`}>Brand Registry</button>
        <button onClick={() => setActiveView('MODELS')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'MODELS' ? 'bg-white text-black shadow-md' : 'text-slate-400'}`}>Model Registry</button>
      </div>

      {isAdmin && (
        <div className="bg-white p-8 rounded-[40px] border-2 border-slate-100 shadow-xl">
          <h3 className="text-sm font-black uppercase mb-6 text-black">Add New {activeView === 'BRANDS' ? 'Manufacturer' : 'Vehicle Model'}</h3>
          {activeView === 'BRANDS' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select 
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-xs font-bold"
                value={newBrand.category}
                onChange={e => setNewBrand({...newBrand, category: e.target.value as VehicleType})}
              >
                {Object.values(VEHICLE_TYPES).filter(type => type !== VEHICLE_TYPES.ALL).map(type => <option key={type} value={type}>{type}</option>)}
              </select>
              <input 
                type="text" placeholder="Brand Name (e.g. Toyota)" 
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-xs font-bold"
                value={newBrand.name || ''}
                onChange={e => setNewBrand({...newBrand, name: e.target.value})}
              />
              <button onClick={handleAddBrand} className="px-6 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">Commit Brand</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select 
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-xs font-bold"
                value={newModel.brandId || ''}
                onChange={e => setNewModel({...newModel, brandId: e.target.value})}
              >
                <option value="">Select Manufacturer</option>
                {brands.map(b => <option key={b.id} value={b.id}>{b.name} ({b.category})</option>)}
              </select>
              <input 
                type="text" placeholder="Model Name (e.g. Corolla)" 
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-xs font-bold"
                value={newModel.name || ''}
                onChange={e => setNewModel({...newModel, name: e.target.value})}
              />
              <button onClick={handleAddModel} className="px-6 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">Commit Model</button>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-white/50 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-8 py-6">{activeView === 'BRANDS' ? 'Manufacturer' : 'Vehicle Model'}</th>
              <th className="px-8 py-6">{activeView === 'BRANDS' ? 'Category' : 'Parent Brand'}</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-bold">
            {activeView === 'BRANDS' ? brands.map(b => (
              <tr key={b.id} className="hover:bg-slate-50 group transition-all">
                <td className="px-8 py-5 text-sm font-black uppercase">{b.name}</td>
                <td className="px-8 py-5 text-[10px] font-black text-[#ed1c24] tracking-widest uppercase">
                  {b.category}
                </td>
                <td className="px-8 py-5 text-right">
                  {isAdmin && <button onClick={() => deleteBrand(b.id)} className="p-2 text-slate-300 hover:text-[#ed1c24] transition-colors"><Icons.Delete /></button>}
                </td>
              </tr>
            )) : models.map(m => (
              <tr key={m.id} className="hover:bg-slate-50 group transition-all">
                <td className="px-8 py-5 text-sm font-black uppercase">{m.name}</td>
                <td className="px-8 py-5 text-xs font-bold text-slate-400 uppercase">{brands.find(b => b.id === m.brandId)?.name || 'Unknown'}</td>
                <td className="px-8 py-5 text-right">
                   {isAdmin && <button onClick={() => deleteModel(m.id)} className="p-2 text-slate-300 hover:text-[#ed1c24] transition-colors"><Icons.Delete /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CatalogManagement;
