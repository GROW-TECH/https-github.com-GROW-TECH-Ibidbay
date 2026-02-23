
import React, { useState } from 'react';
import { Appointment, User } from '../types';
import { Icons } from '../src/constants';

interface AppProps {
  appointments: Appointment[];
  users: User[];
  onAdd: (a: Appointment) => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
}

const AppointmentTab: React.FC<AppProps> = ({ appointments, users, onAdd, onDelete, isAdmin }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState<Partial<Appointment>>({ status: 'SCHEDULED' });

  const handleAdd = () => {
    const newA: Appointment = {
      ...formData as any,
      id: `AP-${Date.now()}`,
      employeeId: '9000000003'
    };
    onAdd(newA);
    setShowAdd(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Appointments</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Strategic Client Visit Schedule</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> New Booking
          </button>
        )}
      </header>

      {showAdd && (
        <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 shadow-2xl animate-in slide-in-from-top-4">
          <h3 className="text-lg font-black uppercase mb-6 text-black">Schedule Visit / Test Drive</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <select className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, clientId: e.target.value})}>
              <option>Select Client</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.phone})</option>)}
            </select>
            <input type="date" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, date: e.target.value})} />
            <input type="time" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, time: e.target.value})} />
            <input type="text" placeholder="Purpose (e.g., Test Drive)" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold md:col-span-3" onChange={e => setFormData({...formData, purpose: e.target.value})} />
          </div>
          <div className="mt-8 flex gap-3">
             <button onClick={handleAdd} className="px-8 py-3 bg-black text-white rounded-xl text-xs font-black uppercase">Save Schedule</button>
             <button onClick={() => setShowAdd(false)} className="px-8 py-3 bg-slate-100 text-slate-400 rounded-xl text-xs font-black uppercase">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-10 rounded-[56px] border border-slate-200 shadow-sm">
           <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 text-center">Calendar Summary</h3>
           <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black">
              {['S','M','T','W','T','F','S'].map(d => <span key={d} className="text-slate-300 p-2">{d}</span>)}
              {Array.from({length: 31}).map((_, i) => (
                <div key={i} className={`p-3 rounded-2xl transition-all cursor-pointer ${i === 11 ? 'bg-[#ed1c24] text-white shadow-lg' : 'hover:bg-slate-50 text-slate-600'}`}>
                  {i + 1}
                </div>
              ))}
           </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-[56px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Upcoming Appointments</h3>
          </div>
          <div className="divide-y divide-slate-100">
             {appointments.map(app => (
               <div key={app.id} className="p-8 flex items-center justify-between hover:bg-slate-50 transition-all group">
                 <div className="flex items-center gap-8">
                    <div className="text-center w-14">
                      <p className="text-[10px] font-black text-slate-300 uppercase leading-none mb-1.5">APR</p>
                      <p className="text-2xl font-black text-black leading-none">{app.date.split('-')[2]}</p>
                    </div>
                    <div className="w-px h-10 bg-slate-200"></div>
                    <div>
                      <h4 className="text-base font-black text-black leading-none uppercase">{users.find(u => u.id === app.clientId)?.name}</h4>
                      <p className="text-[10px] font-black text-[#ed1c24] uppercase mt-2 tracking-widest">{app.purpose} @ {app.time}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-6">
                    <span className="px-3 py-1 bg-black text-[#ffcb05] rounded-full text-[8px] font-black uppercase tracking-widest">Staff: {users.find(u => u.id === app.employeeId)?.name.split(' ')[0]}</span>
                    {isAdmin && (
                      <button onClick={() => onDelete(app.id)} className="p-2.5 bg-red-50 text-[#ed1c24] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"><Icons.Delete /></button>
                    )}
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentTab;
