
import React, { useState } from 'react';
import { Api } from '../services/api';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await Api.auth.login(identifier, password);
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid credentials. Check your Mobile/Email and Password.');
    }
  };

  const handleAdminQuickLogin = async () => {
    const adminUser = await Api.auth.login('admin', 'admin123');
    if (adminUser) {
      onLogin(adminUser);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1c24]/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#ffcb05]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="w-full max-w-md bg-white rounded-[48px] shadow-2xl overflow-hidden relative z-10 p-12 flex flex-col items-center">
        <div className="mb-12 flex flex-col items-center">
          <div className="flex items-end gap-1 mb-2">
            <span className="text-5xl font-black text-black leading-none tracking-tighter">ib</span>
            <div className="relative w-16 h-12">
               <svg viewBox="0 0 100 60" className="w-full h-full">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#ffcb05" strokeWidth="12" strokeLinecap="round" />
                <path className="needle-anim" d="M 50 50 L 75 15" stroke="#ed1c24" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="50" r="8" fill="#ed1c24" />
              </svg>
            </div>
            <span className="text-5xl font-black text-black leading-none tracking-tighter">dbay</span>
          </div>
          <p className="text-[11px] font-black text-[#ed1c24] tracking-[0.4em] uppercase">Enterprise Cloud Access</p>
        </div>

        <h2 className="text-2xl font-black text-black uppercase tracking-tighter mb-8 text-center">Identity Verification</h2>
        
        <form onSubmit={handleLogin} className="w-full space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email or Mobile ID</label>
            <input 
              type="text" 
              className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-3xl outline-none focus:border-black font-bold text-sm transition-all" 
              placeholder="e.g. 9000000001"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Password</label>
            <input 
              type="password" 
              className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-3xl outline-none focus:border-black font-bold text-sm transition-all" 
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-[10px] font-black text-[#ed1c24] uppercase tracking-widest text-center mt-2">{error}</p>}

          <button type="submit" className="w-full py-6 bg-black text-white rounded-[32px] text-xs font-black uppercase tracking-[0.3em] shadow-xl hover:bg-[#ed1c24] transition-all transform active:scale-95 mt-6">
            Authorize Node
          </button>
        </form>

        <div className="w-full border-t border-slate-100 mt-10 pt-8 flex flex-col gap-4">
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] text-center mb-2">Access Portal Options</p>
           <button 
             onClick={handleAdminQuickLogin}
             className="w-full py-4 bg-[#ffcb05] text-black border-2 border-black rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-[#ffcb05] transition-all shadow-lg active:scale-95"
           >
             Admin Portal Access
           </button>
        </div>

        <p className="mt-12 text-[9px] font-black text-slate-300 uppercase tracking-[0.2em] text-center">
          Authorized personnel only. All access is logged and audited.
          <br/>© 2024 ibdbay Motors Pvt Ltd.
        </p>
      </div>
    </div>
  );
};

export default Auth;
