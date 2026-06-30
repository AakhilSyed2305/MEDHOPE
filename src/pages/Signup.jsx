import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Mail, Lock, User, Heart, ShieldCheck } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('donor'); // donor, patient
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast("Please fill in all inputs.", "error");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }

    setLoading(true);
    try {
      await signup(email, password, name, role);
      showToast("Account created successfully! Welcome to MEDHOPE.", "success");
      
      // Redirect
      if (role === 'patient') navigate('/dashboard');
      else navigate('/campaigns');
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 min-h-[85vh] flex flex-col justify-center">
      
      <div className="p-8 sm:p-10 rounded-3xl border border-slate-105 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-md shadow-premium space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex justify-center items-center w-11 h-11 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md mx-auto">
            <Heart className="w-5.5 h-5.5 fill-white/10" />
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white pt-2">Join MEDHOPE</h2>
          <p className="text-[11px] text-slate-400">Join our life-saving medical crowdfunding network</p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Role selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Select Profile Role</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('donor')}
                className={`py-2 text-xs font-bold rounded-xl border transition ${
                  role === 'donor'
                    ? 'bg-primary/5 border-primary text-primary'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                Verified Supporter (Donor)
              </button>
              <button
                type="button"
                onClick={() => setRole('patient')}
                className={`py-2 text-xs font-bold rounded-xl border transition ${
                  role === 'patient'
                    ? 'bg-primary/5 border-primary text-primary'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                Seeking Treatment Help
              </button>
            </div>
          </div>

          <div className="space-y-1.5 relative">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="e.g. Amit Verma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5 relative">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5 relative">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold shadow-md shadow-primary/10 transition flex justify-center items-center"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        {/* Redirect */}
        <p className="text-[11px] text-center text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-primary dark:text-primary-light font-bold hover:underline">
            Log In
          </Link>
        </p>

      </div>

    </div>
  );
}
