import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Target, ShieldCheck, Activity, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CampaignCard({ campaign }) {
  const {
    id,
    patientName,
    age,
    disease,
    hospital,
    goalAmount,
    raisedAmount,
    daysLeft,
    emergency,
    status,
    image
  } = campaign;

  const percentage = Math.min(Math.round((raisedAmount / goalAmount) * 100), 100);

  return (
    <motion.div
      className="flex flex-col h-full rounded-3xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 backdrop-blur-md overflow-hidden hover:shadow-premium-hover transition-all duration-300 relative group"
      whileHover={{ y: -6 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Banner Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={image}
          alt={patientName}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-2">
          {emergency && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide uppercase bg-error text-white shadow-sm shadow-error/20 animate-pulse">
              <Activity className="w-3 h-3 mr-1" />
              Emergency
            </span>
          )}
          {status === 'approved' && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide uppercase bg-secondary text-white shadow-sm shadow-secondary/20">
              <ShieldCheck className="w-3 h-3 mr-1" />
              Verified
            </span>
          )}
        </div>
      </div>

      {/* Details Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        {/* Disease Tag */}
        <span className="text-[10px] font-bold tracking-widest uppercase text-primary dark:text-primary-light">
          {disease.split('(')[0]}
        </span>

        {/* Patient Name / Age */}
        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5 line-clamp-1">
          {patientName}
        </h3>

        {/* Info Rows */}
        <div className="space-y-2 mt-3.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-slate-400" />
            <span>Age: {age} Years</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium truncate max-w-[200px]" title={hospital}>
              🏨 {hospital.split(',')[0]}
            </span>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-5.5 space-y-2.5 flex-grow flex flex-col justify-end">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              ₹{raisedAmount.toLocaleString('en-IN')} <span className="font-normal text-slate-400">raised</span>
            </span>
            <span className="font-bold text-primary dark:text-primary-light">{percentage}%</span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* Target & Daysleft Footer */}
          <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1.5">
            <div className="flex items-center space-x-1">
              <Target className="w-3.5 h-3.5 text-slate-400" />
              <span>Goal: ₹{goalAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{daysLeft} days left</span>
            </div>
          </div>
        </div>

        {/* Card CTA Actions */}
        <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <Link
            to={`/campaign/${id}`}
            className="flex justify-center items-center py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            Read Story
          </Link>
          <Link
            to={`/campaign/${id}?donate=true`}
            className="flex justify-center items-center py-2.5 text-xs font-bold bg-primary hover:bg-primary-dark text-white rounded-xl shadow-md shadow-primary/10 transition-colors"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
