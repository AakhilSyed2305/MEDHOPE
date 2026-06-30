import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin, Mail, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo & Intro */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="flex justify-center items-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary text-white shadow-md">
                <Heart className="w-4 h-4 fill-white/10" />
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                MED<span className="text-primary">HOPE</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              MEDHOPE is a premium decentralized fundraising ecosystem. We bridge the gap between financial scarcity and life-saving healthcare treatments.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:text-primary dark:hover:text-primary-light transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:text-primary dark:hover:text-primary-light transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:text-primary dark:hover:text-primary-light transition-all">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links 1 */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Campaigns</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/campaigns" className="hover:text-primary transition-colors">Cancer Treatment</Link>
              </li>
              <li>
                <Link to="/campaigns" className="hover:text-primary transition-colors">Heart Surgery</Link>
              </li>
              <li>
                <Link to="/campaigns" className="hover:text-primary transition-colors">Accident & Spine Care</Link>
              </li>
              <li>
                <Link to="/campaigns" className="hover:text-primary transition-colors">Pediatric Emergency</Link>
              </li>
            </ul>
          </div>

          {/* Quick links 2 */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">About Us</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">Hospital Partners</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">Success Stories</a>
              </li>
            </ul>
          </div>

          {/* Security & Verification */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Security & Trust</h4>
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-start space-x-3">
              <ShieldCheck className="w-8 h-8 text-secondary flex-shrink-0" />
              <div className="space-y-1">
                <h5 className="text-[11px] font-bold text-slate-900 dark:text-white">100% Verified</h5>
                <p className="text-[10px] leading-relaxed">
                  Every campaign undergoes double-layer verification via partner medical boards and government IDs.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-100 dark:bg-slate-900 my-10" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} MEDHOPE Platform. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Disclaimers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
