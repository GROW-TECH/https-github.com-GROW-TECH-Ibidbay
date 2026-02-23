
import React, { useState } from 'react';
import { Product, Yard, User, VehicleType } from '../types';
import { Icons, VEHICLE_TYPES } from '../src/constants';

interface YardProps {
  yards: Yard[];
  products: Product[];
  users: User[];
  isAdmin: boolean;
  onAdd: (y: Yard) => void;
  onUpdate: (id: string, y: Partial<Yard>) => void;
  onDelete: (id: string) => void;
}

const YardManagement: React.FC<YardProps> = ({ yards, products, users, isAdmin, onAdd, onUpdate, onDelete }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState<Partial<Yard>>({ status: 'OPERATIONAL' });
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = async () => {
    try {
      if (editingId) {
        await onUpdate(editingId, formData);
        alert("Yard updated successfully");
      } else {
        const newY: Yard = {
          ...formData as any,
          id: 'y' + (Date.now() % 10000),
          capacity: Number(formData.capacity) || 50,
        };
        await onAdd(newY);
        alert("Yard initialized successfully");
      }
      setShowAdd(false);
      setEditingId(null);
      setFormData({ status: 'OPERATIONAL' });
    } catch (error: any) {
      alert(`Operation failed: ${error.message}`);
    }
  };

  const handleEdit = (yard: Yard) => {
    setFormData(yard);
    setEditingId(yard.id);
    setShowAdd(true);
  };

  const filteredYards = yards.filter(yard => 
    yard.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    yard.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Yard Logistics Registry</h2>
          <p className="text-slate-500 text-sm font-medium italic">Physical asset location and storage tracking</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
          <div className="relative group flex-1 sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icons.Search className="w-4 h-4 text-slate-400 group-focus-within:text-black transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search Location..." 
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-100 rounded-xl outline-none text-[10px] font-black uppercase tracking-widest focus:border-black transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {isAdmin && (
            <button 
              onClick={() => setShowAdd(true)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl whitespace-nowrap"
            >
              <Icons.Add /> Add New Yard
            </button>
          )}
        </div>
      </header>

      {showAdd && (
        <div className="bg-white p-10 rounded-[40px] border-2 border-slate-200 shadow-2xl animate-in slide-in-from-top-4">
          <h3 className="text-xl font-black uppercase mb-8 text-black">{editingId ? 'Modify Yard Node' : 'Establish New Yard Node'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <input type="text" placeholder="Yard Name" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
            <input type="text" placeholder="Location City/Area" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} />
            <input type="number" placeholder="Vehicle Capacity" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={formData.capacity || ''} onChange={e => setFormData({...formData, capacity: Number(e.target.value)})} />
            <select className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={formData.managerId || ''} onChange={e => setFormData({...formData, managerId: e.target.value})}>
              <option value="">Assign Manager</option>
              {users.filter(u => u.role === 'ADMIN' || u.role === 'EMPLOYEE').map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
            <input type="text" placeholder="Contact Number" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={formData.contactNumber || ''} onChange={e => setFormData({...formData, contactNumber: e.target.value})} />
          </div>
          <div className="mt-10 flex gap-4">
             <button onClick={handleSave} className="px-10 py-4 bg-black text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em]">{editingId ? 'Update Yard' : 'Initialize Yard'}</button>
             <button onClick={() => { setShowAdd(false); setEditingId(null); setFormData({ status: 'OPERATIONAL' }); }} className="px-10 py-4 bg-slate-100 text-slate-400 rounded-2xl text-xs font-black uppercase tracking-[0.2em]">Abort</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredYards.map(yard => {
          const yardAssets = products.filter(p => p.yardId === yard.id);
          const manager = users.find(u => u.id === yard.managerId);
          return (
            <div key={yard.id} className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group">
              <div className="p-6 bg-slate-900 text-white flex justify-between items-center group-hover:bg-[#ed1c24] transition-colors">
                <div className="flex flex-col">
                  <h3 className="font-black text-sm tracking-tight uppercase">{yard.name}</h3>
                  <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest">{yard.location}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded">{yardAssets.length} / {yard.capacity}</span>
              </div>
              <div className="p-6 flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[300px]">
                {yardAssets.length > 0 ? yardAssets.map(asset => (
                  <div key={asset.id} className="py-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
                      <img src={asset.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black text-slate-900 truncate uppercase">{asset.name}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        {asset.type} • {asset.brand}
                      </p>
                    </div>
                  </div>
                )) : (
                  <div className="py-10 text-center text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Yard Empty</div>
                )}
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Manager:</span>
                  <span className="text-black">{manager?.name || 'Unassigned'}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Contact:</span>
                  <span className="text-black">{yard.contactNumber}</span>
                </div>
                {isAdmin && (
                  <div className="pt-2 flex gap-2">
                    <button onClick={() => onDelete(yard.id)} className="flex-1 py-3 bg-red-50 text-[#ed1c24] rounded-xl text-[9px] font-black uppercase tracking-widest border border-red-100 hover:bg-[#ed1c24] hover:text-white transition-all">Decommission</button>
                    <button onClick={() => handleEdit(yard)} className="p-3 bg-slate-200 rounded-xl hover:bg-black hover:text-[#ffcb05] transition-all"><Icons.Edit /></button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default YardManagement;
