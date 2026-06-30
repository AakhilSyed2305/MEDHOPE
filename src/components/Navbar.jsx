import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { 
  Heart, Menu, X, Bell, User, LogOut, Layout, PlusCircle, Settings, Award 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { notifications, markNotificationsAsRead } = useDatabase();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setProfileOpen(false);
      navigate('/');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const unreadNotifs = notifications.filter(n => !n.read).length;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Campaigns', path: '/campaigns' },
    { name: 'How It Works', path: '/#how-it-works' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' }
  ];

  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    if (path.startsWith('/#')) {
      const elementId = path.substring(2);
      if (location.pathname === '/') {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(elementId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      navigate(path);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="flex justify-center items-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-primary/20">
              <Heart className="w-5.5 h-5.5 fill-white/10" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              MED<span className="text-primary dark:text-primary-light">HOPE</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="text-[14px] font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />

            {currentUser ? (
              <div className="flex items-center space-x-4 relative">
                {/* Notifications Bell */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setNotifOpen(!notifOpen);
                      setProfileOpen(false);
                      if (!notifOpen) markNotificationsAsRead();
                    }}
                    className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative focus:outline-none"
                  >
                    <Bell className="w-5.5 h-5.5" />
                    {unreadNotifs > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-accent rounded-full animate-pulse" />
                    )}
                  </button>

                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden z-50"
                      >
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900">
                          <span className="font-semibold text-sm text-slate-900 dark:text-white">Notifications</span>
                          {unreadNotifs > 0 && (
                            <span className="text-xs bg-primary/10 text-primary dark:text-primary-light px-2 py-0.5 rounded-full font-medium">
                              {unreadNotifs} new
                            </span>
                          )}
                        </div>
                        <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                          {notifications.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-400 dark:text-slate-500">
                              No notifications yet
                            </div>
                          ) : (
                            notifications.map((notif) => (
                              <div key={notif.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{notif.title}</p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{notif.message}</p>
                                <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-2 block">
                                  {new Date(notif.date).toLocaleDateString()}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Trigger */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setProfileOpen(!profileOpen);
                      setNotifOpen(false);
                    }}
                    className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition focus:outline-none"
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-lg object-cover ring-2 ring-primary/20"
                    />
                    <span className="text-xs font-semibold max-w-[90px] truncate text-slate-800 dark:text-slate-200">
                      {currentUser.name.split(' ')[0]}
                    </span>
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="absolute right-0 mt-3 w-56 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden z-50 p-2 space-y-1"
                      >
                        <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-800 mb-1">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize font-medium mt-0.5">
                            Role: {currentUser.role}
                          </p>
                        </div>

                        {currentUser.role === 'admin' && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-primary/5 hover:text-primary dark:hover:bg-slate-800 dark:hover:text-primary-light rounded-xl transition"
                          >
                            <Award className="w-4 h-4 text-primary" />
                            <span>Admin Panel</span>
                          </Link>
                        )}

                        {currentUser.role === 'patient' && (
                          <Link
                            to="/dashboard"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-primary/5 hover:text-primary dark:hover:bg-slate-800 dark:hover:text-primary-light rounded-xl transition"
                          >
                            <Layout className="w-4 h-4 text-primary" />
                            <span>Dashboard</span>
                          </Link>
                        )}

                        <Link
                          to="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-primary/5 hover:text-primary dark:hover:bg-slate-800 dark:hover:text-primary-light rounded-xl transition"
                        >
                          <User className="w-4 h-4 text-slate-500" />
                          <span>My Profile</span>
                        </Link>

                        {currentUser.role === 'patient' && (
                          <Link
                            to="/create"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-primary/5 hover:text-primary dark:hover:bg-slate-800 dark:hover:text-primary-light rounded-xl transition"
                          >
                            <PlusCircle className="w-4 h-4 text-slate-500" />
                            <span>Start Fundraiser</span>
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-error hover:bg-error/5 rounded-xl transition text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3.5">
                <Link
                  to="/login"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 text-xs font-semibold bg-primary hover:bg-primary-dark text-white rounded-xl shadow-md shadow-primary/10 hover:shadow-lg transition duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center space-x-2.5 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className="w-full text-left block px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/55 rounded-xl transition"
                >
                  {link.name}
                </button>
              ))}

              <div className="h-px bg-slate-100 dark:bg-slate-800 my-3" />

              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 px-3 py-2">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-lg" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                      <p className="text-[10px] text-slate-500 capitalize">{currentUser.role}</p>
                    </div>
                  </div>

                   {currentUser.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
                    >
                      <Award className="w-4 h-4 text-primary" />
                      <span>Admin Panel</span>
                    </Link>
                  )}

                  {currentUser.role === 'patient' && (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
                    >
                      <Layout className="w-4 h-4 text-primary" />
                      <span>Dashboard</span>
                    </Link>
                  )}

                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
                  >
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-sm font-medium text-error hover:bg-error/5 rounded-xl text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3.5 px-3 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex justify-center items-center py-2 text-sm font-semibold border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex justify-center items-center py-2 text-sm font-semibold bg-primary text-white rounded-xl shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
