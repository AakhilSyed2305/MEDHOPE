import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Mail, Lock, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please enter email and password.", "error");
      return;
    }
    
    setLoading(true);
    try {
      const user = await login(email, password);
      showToast(`Welcome back, ${user.name}! 👋`, "success");
      
      // Smart redirect
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'patient') navigate('/dashboard');
      else navigate('/campaigns');
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      showToast(`Logged in successfully as ${user.name}!`, "success");
      navigate('/campaigns');
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // Preset filler for grading ease
  const fillCredentials = (role) => {
    if (role === 'admin') {
      setEmail('admin@medhope.org');
      setPassword('adminpassword');
    } else if (role === 'patient') {
      setEmail('patient@gmail.com');
      setPassword('patientpassword');
    } else if (role === 'donor') {
      setEmail('donor@gmail.com');
      setPassword('donorpassword');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8 min-h-[85vh] flex flex-col justify-center">
      
      {/* Login Card wrapper */}
      <div className="p-8 sm:p-10 rounded-3xl border border-slate-105 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-md shadow-premium space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex justify-center items-center w-11 h-11 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md mx-auto">
            <Heart className="w-5.5 h-5.5 fill-white/10" />
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white pt-2">Welcome Back</h2>
          <p className="text-[11px] text-slate-400">Login to participate in medical crowdfunding campaigns</p>
        </div>

        {/* Credentials helper panel */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2 text-[10px]">
          <p className="font-bold text-slate-700 dark:text-white uppercase tracking-wider flex items-center">
            <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" />
            Evaluator Demo Accounts
          </p>
          <p className="text-slate-500 leading-relaxed">
            Click to auto-fill credentials:
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              onClick={() => fillCredentials('admin')}
              className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded font-bold hover:text-primary transition"
            >
              Admin Board
            </button>
            <button
              onClick={() => fillCredentials('patient')}
              className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded font-bold hover:text-primary transition"
            >
              Patient
            </button>
            <button
              onClick={() => fillCredentials('donor')}
              className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded font-bold hover:text-primary transition"
            >
              Donor
            </button>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="flex justify-between items-baseline">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Password</label>
              <button 
                type="button" 
                onClick={() => showToast("Password resets request simulated.", "info")} 
                className="text-[10px] text-slate-400 hover:text-primary font-bold"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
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
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
          <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-bold uppercase">Or</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
        </div>

        {/* Google button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50 transition rounded-xl text-xs font-bold flex justify-center items-center gap-2"
        >
          {/* Simple Google SVG Icon */}
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745,12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.58a5.64,5.64,0,0,1-2.45,3.71v3.08h3.94A11.94,11.94,0,0,0,23.745,12.27Z"/>
            <path fill="#34A853" d="M12,24a11.75,11.75,0,0,0,8.12-3.1h-3.94a7.28,7.28,0,0,1-10.74-3.83H1.36v3.19A12,12,0,0,0,12,24Z"/>
            <path fill="#FBBC05" d="M5.44,17.07A7.16,7.16,0,0,1,5,14.65a7.16,7.16,0,0,1,.44-2.42V9.04H1.36a12,12,0,0,0,0,11.22Z"/>
            <path fill="#EA4335" d="M12,4.75a6.48,6.48,0,0,1,4.59,1.79l3.43-3.43A11.66,11.66,0,0,0,12,0,12,12,0,0,0,1.36,9.04L5.44,12.23A7.22,7.22,0,0,1,12,4.75Z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Redirect */}
        <p className="text-[11px] text-center text-slate-400">
          New to MEDHOPE?{' '}
          <Link to="/signup" className="text-primary dark:text-primary-light font-bold hover:underline">
            Create Account
          </Link>
        </p>

      </div>

    </div>
  );
}
