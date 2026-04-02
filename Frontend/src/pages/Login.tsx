import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeOff, ShieldCheck } from 'lucide-react';
import { ShaderAnimation } from '@/components/ui/shader-animation';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full font-sans relative overflow-hidden">
      
      {/* Background Shader Animation taking up full screen */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
      </div>

      {/* Center Console Overlay */}
      <div className="z-10 bg-white/95 backdrop-blur-md border border-slate-100 rounded-3xl shadow-2xl p-10 w-full max-w-lg mx-4">
        
        {/* Logo Match with the Shader Blue */}
        <div className="mb-8 flex flex-col items-center justify-center">
          <div className="text-primary-500 font-bold text-[3rem] tracking-tighter flex items-center justify-center">
            CRM<span className="text-slate-200">.</span>
          </div>
          <p className="mt-3 text-slate-500 font-medium">Manage Your Sales & Grow Your Business</p>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Login</h1>
          <p className="text-slate-500 mt-2 text-sm font-medium">Please login to continue to your account.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Email Address <span className="text-red-500">*</span></label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors placeholder-slate-400 font-medium" 
              placeholder="Enter your email address"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Password <span className="text-red-500">*</span></label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors placeholder-slate-400 font-medium" 
                placeholder="Enter your password"
                required
              />
              <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
                <EyeOff className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button type="button" className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
              <ShieldCheck className="w-4 h-4" />
              Login with Authenticator App
            </button>
            <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">Forgot Password?</a>
          </div>

          <div className="pt-4 flex justify-center">
            <button type="submit" className="bg-primary-500 hover:bg-primary-600 text-white w-full font-semibold py-3 px-10 rounded-lg transition-transform active:scale-[0.98] shadow-md shadow-primary-500/30">
              Login
            </button>
          </div>
        </form>

        <div className="mt-12 text-xs text-center text-slate-400 font-medium pt-8">
          © 2026, Dahlia Technologies Pvt. Ltd
        </div>
      </div>
      
    </div>
  );
};
