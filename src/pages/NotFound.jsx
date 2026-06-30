import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      
      {/* 404 Icon Illustration */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary"
      >
        <Heart className="w-12 h-12 stroke-[1.5] text-primary" />
        <span className="absolute -top-1.5 -right-1.5 bg-error text-white font-bold text-xs px-2 py-0.5 rounded-full">
          404
        </span>
      </motion.div>

      <div className="space-y-2">
        <h2 className="text-xl font-black text-slate-900 dark:text-white">Page Not Found</h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
          The medical case record or page resource you requested does not exist or has been archived.
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold hover:bg-slate-50 transition flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>Go Back</span>
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/10 hover:bg-primary-dark transition flex items-center space-x-1.5"
        >
          <Home className="w-4 h-4" />
          <span>Home Page</span>
        </button>
      </div>

    </div>
  );
}
