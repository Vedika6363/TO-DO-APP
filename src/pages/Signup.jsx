import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { X, User, Mail, Lock } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Signup({ onSwitch }) {
  const { signup } = useContext(AppContext);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password.length < 6) return toast.error("Password must be 6+ chars");
    signup(formData);
    toast.success("Account created successfully");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-[480px] rounded-2xl shadow-2xl p-8 relative"
      >
        <button className="absolute right-6 top-6 text-slate-400"><X size={24} /></button>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Get Started</h1>
          <p className="text-slate-500 mt-2">
            Already a member? <button onClick={onSwitch} className="text-blue-600 font-semibold hover:underline">Sign In</button>
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
            <input 
              type="text" 
              placeholder="e.g. John Doe"
              className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com"
              className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="Min 6 characters"
              className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <button className="w-full py-4 bg-[#065f46] hover:bg-[#064e3b] text-white font-bold rounded-xl shadow-lg mt-4 transition-all">
            Create Account
          </button>
        </form>

        <p className="text-center text-[11px] text-slate-400 mt-8">
          By clicking Register, you agree to our <span className="underline">Terms of Service</span>.
        </p>
      </motion.div>
    </div>
  );
}