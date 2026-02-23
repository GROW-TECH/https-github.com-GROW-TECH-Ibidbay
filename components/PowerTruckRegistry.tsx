
import React, { useState, useEffect } from 'react';
import { PowerTruckLead } from '../types';
import { Api } from '../services/api';
import { Icons, DISTRICT_CODES, VEHICLE_CODES, ROLE_CODES } from '../src/constants';

const PowerTruckRegistry: React.FC = () => {
  const [leads, setLeads] = useState<PowerTruckLead[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedLead, setSelectedLead] = useState<PowerTruckLead | null>(null);
  const [formData, setFormData] = useState<Partial<PowerTruckLead>>({
    date: new Date().toISOString().split('T')[0],
    reInvite: '',
    name: '',
    mobileNo: '',
    email: '',
    district: '',
    district_code: '',
    vehicle_code: '',
    role_code: '',
    combined_code: '',
    place: '',
    type: 'Tipper Buyer',
    roleType: '',
    wheelerType: '6 Wheeler',
    vehicleNumber: '',
    yearFrom: new Date().getFullYear() - 5,
    yearTo: new Date().getFullYear(),
    make: '',
    vehicleName: '',
    fuel: 'Diesel',
    budget: 0,
    remarks: ''
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const loadLeads = async () => {
      setLeads(await Api.powerTruckLeads.list());
    };
    loadLeads();
  }, []);

  const handleEdit = (lead: PowerTruckLead) => {
    setFormData(lead);
    setEditingId(lead.id);
    setShowAdd(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.mobileNo) {
      return alert("Name and Mobile No are mandatory fields.");
    }

    try {
      // Auto-generate codes
      const dCode = formData.district_code || DISTRICT_CODES[formData.district || ''] || 'XX';
      
      // Determine vehicle type for code
      let vType = 'TIP';
      if (formData.type?.includes('JCB')) vType = 'JCB';
      else if (formData.vehicleName?.toLowerCase().includes('bulldozer')) vType = 'BLD';
      else if (formData.vehicleName?.toLowerCase().includes('mixer')) vType = 'CMC';
      else if (formData.vehicleName?.toLowerCase().includes('excavator')) vType = 'EXC';
      const vCode = formData.vehicle_code || VEHICLE_CODES[vType] || vType;

      // Determine role for code
      const rCode = formData.role_code || ROLE_CODES[formData.roleType || 'Buyer'] || 'BYR';

      const combined = `${dCode}-${vCode}-${rCode}`;

      if (editingId) {
        const updatedLeads = await Api.powerTruckLeads.update(editingId, {
          ...formData,
          district_code: dCode,
          vehicle_code: vCode,
          role_code: rCode,
          combined_code: combined
        });
        setLeads(updatedLeads);
        alert("Record updated successfully!");
      } else {
        const newLead: PowerTruckLead = {
          ...formData as PowerTruckLead,
          id: `PTL-${Date.now()}`,
          district_code: dCode,
          vehicle_code: vCode,
          role_code: rCode,
          combined_code: combined,
          createdAt: new Date().toISOString()
        };
        const updatedLeads = await Api.powerTruckLeads.add(newLead);
        setLeads(updatedLeads);
        alert("Record saved successfully!");
      }
      
      setShowAdd(false);
      setEditingId(null);
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        reInvite: '',
        name: '',
        mobileNo: '',
        email: '',
        district: '',
        district_code: '',
        vehicle_code: '',
        role_code: '',
        combined_code: '',
        place: '',
        type: 'Tipper Buyer',
        wheelerType: '6 Wheeler',
        vehicleNumber: '',
        yearFrom: new Date().getFullYear() - 5,
        yearTo: new Date().getFullYear(),
        make: '',
        vehicleName: '',
        fuel: 'Diesel',
        budget: 0,
        remarks: ''
      });
    } catch (error: any) {
      alert(`Failed to save record: ${error.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      const updated = await Api.powerTruckLeads.delete(id);
      setLeads(updated);
    }
  };

  const inputClass = "w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all";
  const labelClass = "text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 block";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Power Truck Registry</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Tipper & JCB Stakeholder Management</p>
        </div>
        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> Add New Record
          </button>
        )}
      </header>

      {showAdd ? (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-2xl animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-4">
            <h3 className="text-sm font-black uppercase text-black">{editingId ? 'Edit' : 'Register'} Power Truck</h3>
            <button type="button" onClick={() => { setShowAdd(false); setEditingId(null); }} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-black">Back to Registry</button>
          </div>
          
          <div className="space-y-12">
            {/* Stakeholder Information */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ed1c24] rounded-full"></span>
                Stakeholder Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Date</label>
                  <input type="date" className={inputClass} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Re-invite</label>
                  <input type="text" className={inputClass} placeholder="Follow-up date/note" value={formData.reInvite} onChange={e => setFormData({...formData, reInvite: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Name</label>
                  <input type="text" className={inputClass} placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Mobile No</label>
                  <input type="text" className={inputClass} placeholder="10-digit mobile" value={formData.mobileNo} onChange={e => setFormData({...formData, mobileNo: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Email</label>
                  <input type="email" className={inputClass} placeholder="email@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>District</label>
                  <input type="text" className={inputClass} placeholder="District" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value, district_code: DISTRICT_CODES[e.target.value] || ''})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>District Code</label>
                  <input type="text" className={inputClass} placeholder="e.g. DH" value={formData.district_code} onChange={e => setFormData({...formData, district_code: e.target.value.toUpperCase()})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Place</label>
                  <input type="text" className={inputClass} placeholder="Area/Locality" value={formData.place} onChange={e => setFormData({...formData, place: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Buyer/Seller Type</label>
                  <select className={inputClass} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                    <option value="Tipper Buyer">Tipper Buyer</option>
                    <option value="Tipper Seller">Tipper Seller</option>
                    <option value="Tipper Dealer">Tipper Dealer</option>
                    <option value="JCB Buyer">JCB Buyer</option>
                    <option value="JCB Seller">JCB Seller</option>
                    <option value="JCB Dealer">JCB Dealer</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Role Type</label>
                  <select className={inputClass} value={formData.roleType} onChange={e => setFormData({...formData, roleType: e.target.value, role_code: ROLE_CODES[e.target.value] || ''})}>
                    {Object.entries(ROLE_CODES).map(([name, code]) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Vehicle Specifications */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ffcb05] rounded-full"></span>
                Power Truck Specifications
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Wheeler Type</label>
                  <select className={inputClass} value={formData.wheelerType} onChange={e => setFormData({...formData, wheelerType: e.target.value})}>
                    <option value="6 Wheeler">6 Wheeler</option>
                    <option value="10 Wheeler">10 Wheeler</option>
                    <option value="12 Wheeler">12 Wheeler</option>
                    <option value="Tracked">Tracked (JCB/Excavator)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Vehicle Number</label>
                  <input type="text" className={inputClass} placeholder="Reg No." value={formData.vehicleNumber} onChange={e => setFormData({...formData, vehicleNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Year From</label>
                  <input type="number" className={inputClass} value={formData.yearFrom} onChange={e => setFormData({...formData, yearFrom: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Year To</label>
                  <input type="number" className={inputClass} value={formData.yearTo} onChange={e => setFormData({...formData, yearTo: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Make</label>
                  <input type="text" className={inputClass} placeholder="e.g. Tata, Ashok Leyland, JCB" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Vehicle Name</label>
                  <input type="text" className={inputClass} placeholder="Model Name" value={formData.vehicleName} onChange={e => setFormData({...formData, vehicleName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Fuel</label>
                  <select className={inputClass} value={formData.fuel} onChange={e => setFormData({...formData, fuel: e.target.value})}>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="All">All</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Budget</label>
                  <input type="number" className={inputClass} placeholder="Price Range" value={formData.budget} onChange={e => setFormData({...formData, budget: Number(e.target.value)})} />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className={labelClass}>Remarks</label>
                  <textarea className={`${inputClass} h-24 resize-none`} placeholder="Additional notes..." value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})} />
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
            <button type="submit" className="flex-1 py-5 bg-black text-[#ffcb05] rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-2xl">
              {editingId ? 'Update' : 'Save'} Record
            </button>
            <button type="button" onClick={() => { setShowAdd(false); setEditingId(null); }} className="px-12 py-5 bg-slate-100 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1500px]">
            <thead className="bg-slate-900 text-white/50 text-[8px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-5">DATE</th>
                <th className="px-6 py-5">RE-INVITE</th>
                <th className="px-6 py-5">NAME</th>
                <th className="px-6 py-5">COMBINED CODE</th>
                <th className="px-6 py-5">MOBILE</th>
                <th className="px-6 py-5">TYPE</th>
                <th className="px-6 py-5">DISTRICT / PLACE</th>
                <th className="px-6 py-5">VEHICLE</th>
                <th className="px-6 py-5">BUDGET</th>
                <th className="px-6 py-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-bold text-[10px]">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <td className="px-6 py-5 text-slate-900">{lead.date}</td>
                  <td className="px-6 py-5 text-[#ed1c24]">{lead.reInvite || 'N/A'}</td>
                  <td className="px-6 py-5 text-black font-black uppercase">{lead.name}</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-black text-[#ffcb05] rounded-lg text-[8px] font-black tracking-widest">
                      {lead.combined_code || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-600">{lead.mobileNo}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2 py-1 rounded-lg text-[8px] ${
                      lead.type.includes('Buyer') ? 'bg-emerald-100 text-emerald-700' : 
                      lead.type.includes('Seller') ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {lead.type}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-600">
                    {lead.district} <span className="text-slate-300 mx-1">/</span> {lead.place}
                  </td>
                  <td className="px-6 py-5 text-slate-900">
                    <span className="text-[8px] text-slate-400 mr-2">{lead.wheelerType}</span>
                    {lead.vehicleName || lead.make}
                  </td>
                  <td className="px-6 py-5 text-emerald-600 font-black">₹{lead.budget.toLocaleString()}</td>
                  <td className="px-6 py-5 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(lead)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Edit /></button>
                      <button onClick={() => setSelectedLead(lead)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Dashboard /></button>
                      <button onClick={() => handleDelete(lead.id)} className="p-2 bg-red-50 text-[#ed1c24] rounded-xl hover:bg-[#ed1c24] hover:text-white transition-all"><Icons.Delete /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-8 py-24 text-center text-slate-200 font-black uppercase tracking-[0.5em]">No Power Truck Records Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-[#ffcb05] rounded-2xl flex items-center justify-center font-black text-xs shadow-lg">
                  {selectedLead.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter">{selectedLead.name}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Record ID: {selectedLead.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Contact Details</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Mobile: <span>{selectedLead.mobileNo}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Email: <span className="lowercase">{selectedLead.email || 'N/A'}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">District: <span>{selectedLead.district}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Place: <span>{selectedLead.place}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Stakeholder Status</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Type: <span className="text-[#ed1c24]">{selectedLead.type}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Date: <span>{selectedLead.date}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Re-invite: <span className="text-[#ed1c24]">{selectedLead.reInvite || 'N/A'}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Requirements</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Budget: <span className="text-emerald-600 font-black">₹{selectedLead.budget.toLocaleString()}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Wheeler: <span>{selectedLead.wheelerType}</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                <div className="bg-black p-6">
                  <h4 className="text-xs font-black text-[#ffcb05] uppercase tracking-widest">Vehicle Specifications</h4>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Make</p>
                        <p className="text-sm font-black text-black">{selectedLead.make}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Model</p>
                        <p className="text-sm font-black text-black">{selectedLead.vehicleName}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Year Range</p>
                        <p className="text-sm font-black text-black">{selectedLead.yearFrom} - {selectedLead.yearTo}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Vehicle No.</p>
                        <p className="text-sm font-black text-[#ed1c24]">{selectedLead.vehicleNumber || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Fuel Type</p>
                      <p className="text-sm font-black text-black">{selectedLead.fuel}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Remarks / Notes</p>
                      <p className="text-xs font-bold text-slate-600 leading-relaxed italic">"{selectedLead.remarks || 'No additional remarks provided.'}"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setSelectedLead(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all shadow-lg">Close Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PowerTruckRegistry;
