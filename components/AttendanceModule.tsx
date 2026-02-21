
import React, { useState } from 'react';
import { User, AttendanceRecord } from '../types';

interface AttendanceProps {
  user: User;
  onClockAction: (km: number) => void;
  history: AttendanceRecord[];
  isAdmin: boolean;
}

const AttendanceModule: React.FC<AttendanceProps> = ({ user, onClockAction, history, isAdmin }) => {
  const [kmInput, setKmInput] = useState<string>("");
  const today = new Date().toISOString().split('T')[0];
  const currentRecord = history.find(r => r.userId === user.id && r.date === today);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Attendance Registry</h2>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Clock Matrix & Petrol Allowance Logs</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-12 rounded-[56px] border-2 border-slate-100 shadow-2xl flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-[32px] bg-black text-[#ffcb05] flex items-center justify-center font-black text-3xl mb-8 shadow-2xl">{user.name.charAt(0)}</div>
          <h3 className="text-2xl font-black text-black uppercase tracking-tight">{user.name}</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 mb-10">Employee ID: {user.phone}</p>
          
          <div className="w-full max-w-sm space-y-5">
            <div className="relative">
              <input 
                type="number" placeholder="Enter KM Reading" value={kmInput}
                onChange={e => setKmInput(e.target.value)}
                className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl text-xl font-black outline-none focus:border-[#ed1c24] transition-all"
              />
              <span className="absolute right-6 top-5 text-xs font-black text-slate-300 tracking-widest">KMS</span>
            </div>
            <button 
              onClick={() => { onClockAction(Number(kmInput)); setKmInput(""); }}
              disabled={!!(currentRecord?.clockOut)}
              className={`w-full py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-sm shadow-xl transition-all ${
                !currentRecord ? 'bg-black text-[#ffcb05] hover:bg-[#ed1c24] hover:text-white' : 
                currentRecord.clockOut ? 'bg-slate-100 text-slate-300' : 'bg-[#ed1c24] text-white hover:bg-black'
              }`}
            >
              {!currentRecord ? 'Clock-In Node' : currentRecord.clockOut ? 'Shift Completed' : 'Clock-Out Final'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[56px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enterprise Attendance Stream</h3>
             {isAdmin && <span className="text-[9px] font-black text-[#ed1c24] uppercase">Live Admin View</span>}
          </div>
          <div className="flex-1 overflow-y-auto max-h-[600px] p-4 space-y-3">
             {history.filter(h => isAdmin || h.userId === user.id).map(h => (
               <div key={h.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 flex items-center justify-between group">
                  <div>
                    <p className="text-[10px] font-black text-black uppercase tracking-widest">{h.userName}</p>
                    <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">{h.date} | {h.clockIn} - {h.clockOut || 'Active'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-[#ed1c24] tracking-tight">{h.endKm ? `${h.endKm - h.startKm} KM Total` : 'Field Trip'}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase mt-1">Earned: ₹{h.endKm ? (h.endKm-h.startKm)*h.petrolRate : '--'}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceModule;
