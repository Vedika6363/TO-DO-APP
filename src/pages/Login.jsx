import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { Eye, EyeOff, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Login({ onSwitch }) {
  const { login } = useContext(AppContext);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(formData.email, formData.password);
    if (success) toast.success("Signed in successfully");
    else toast.error("Invalid credentials");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-[900px] rounded-3xl shadow-xl border border-slate-200 flex overflow-hidden relative"
      >
        {/* Close Button */}
        <button className="absolute right-6 top-6 text-slate-400 hover:text-midnight transition-colors">
          <X size={24} />
        </button>

       {/* LEFT SIDE: Social Logins & Branding */}
<div className="hidden md:flex w-[45%] bg-midnight p-10 flex-col justify-center text-white">
  <h2 className="text-2xl font-bold mb-2 tracking-tight">Welcome Back</h2>
  <p className="text-steel mb-8 text-sm leading-relaxed">Sign in quickly using your social accounts.</p>
  
  <div className="space-y-4">
    {/* Google Button */}
    <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white/10 border border-white/10 rounded-xl hover:bg-white/20 transition-all text-sm font-medium">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5" alt="Google" />
      Continue with Google
    </button>

    <div className="grid grid-cols-3">
      {[
        { name: 'Facebook', icon: 'https://tse4.mm.bing.net/th/id/OIP.NG9rurSRB-eBaQLowLU0gQHaHa?pid=Api&P=0&h=180' },
        { name: 'LinkedIn', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png' },
        { name: 'Github', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg' }
      ].map((platform) => (
        <button 
          key={platform.name} 
          title={platform.name}
          className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-steel/20 transition-all group"
        >
          <img 
            src={platform.icon} 
            alt={platform.name} 
            className={`w-5 h-5 object-contain transition-transform group-hover:scale-110 ${
              platform.name === 'Github' ? 'invert brightness-200' : ''
            }`} 
          />
        </button>
      ))}
    </div>
  </div>
  
        <div className="mt-auto">
            <p className="text-xs text-steel/60">© 2026 Your Project. All rights reserved.</p>
          </div>
        </div>
        
        {/* RIGHT SIDE: Main Form */}
        <div className="flex-1 p-10 md:p-14">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-midnight">Log in</h1>
            <p className="text-slate-500 mt-2">
              New user? <button onClick={onSwitch} className="text-steel font-bold hover:text-midnight transition-colors">Register Now</button>
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                placeholder="name@company.com"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-steel/20 focus:border-steel outline-none transition-all text-midnight"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="relative">
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Password</label>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-steel/20 focus:border-steel outline-none transition-all text-midnight"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[38px] text-slate-400 hover:text-midnight"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-500">
                <input type="checkbox" className="w-4 h-4 rounded accent-midnight" />
                Stay logged in
              </label>
              <button type="button" className="text-steel font-semibold hover:text-midnight transition-colors">Forgot password?</button>
            </div>

            <button className="w-full py-4 bg-midnight hover:bg-midnight/90 text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.99] mt-4">
              Sign In to Account
            </button>
          </form>

          <p className="text-center text-[11px] text-slate-400 mt-10">
            By logging in, you agree to our <span className="text-steel cursor-pointer">Terms of Service</span>.
          </p>
        </div>
      </motion.div>
    </div>
  );
}