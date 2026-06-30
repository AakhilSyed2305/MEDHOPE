import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../components/Toast';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Layout, Heart, FileText, Share2, Award, LogOut, Coins, CreditCard, ChevronRight, CheckCircle2, AlertCircle, Clock 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { campaigns, donations } = useDatabase();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview'); // overview, documents, withdraw
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [ifsc, setIfsc] = useState('');

  // Find current user's campaigns
  const myCampaigns = campaigns.filter(c => c.creatorId === currentUser?.uid);
  const activeCamp = myCampaigns[0]; // For demo, let's track their primary active case

  const myDonations = activeCamp 
    ? donations.filter(d => d.campaignId === activeCamp.id) 
    : [];

  const handleLogout = async () => {
    await logout();
    navigate('/');
    showToast("Logged out successfully.", "info");
  };

  // Recharts demo data mapping daily donation speeds
  const chartData = [
    { name: 'Mon', amount: 15000 },
    { name: 'Tue', amount: 35000 },
    { name: 'Wed', amount: 5000 },
    { name: 'Thu', amount: 48000 },
    { name: 'Fri', amount: 20000 },
    { name: 'Sat', amount: 12000 },
    { name: 'Sun', amount: 95000 }
  ];

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    if (!withdrawAmount || Number(withdrawAmount) <= 0 || Number(withdrawAmount) > activeCamp.raisedAmount) {
      showToast("Invalid withdraw amount", "error");
      return;
    }
    showToast(`Request of ₹${Number(withdrawAmount).toLocaleString('en-IN')} submitted! Direct clearing to ${bankName} is pending hospital invoice matching.`, "success");
    setWithdrawOpen(false);
    setWithdrawAmount('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar Menu */}
        <aside className="lg:col-span-3 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-md space-y-6">
          {/* User profile brief */}
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-primary/10" />
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[140px]">{currentUser.name}</h4>
              <p className="text-[9px] uppercase font-bold text-slate-400">Patient Desk</p>
            </div>
          </div>

          {/* Nav list */}
          <nav className="space-y-2.5">
            {[
              { id: 'overview', label: 'Dashboard Home', icon: <Layout className="w-4.5 h-4.5" /> },
              { id: 'documents', label: 'Medical Documents', icon: <FileText className="w-4.5 h-4.5" /> },
              { id: 'withdraw', label: 'Withdraw Funds', icon: <Coins className="w-4.5 h-4.5" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-md shadow-primary/10'
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/80 dark:text-slate-400'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}

            <div className="h-px bg-slate-100 dark:bg-slate-800 my-4" />

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3.5 py-2.5 text-xs font-bold text-error hover:bg-error/5 rounded-xl transition"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Log Out</span>
            </button>
          </nav>
        </aside>

        {/* Right Dashboard Body */}
        <main className="lg:col-span-9 space-y-8">
          
          {/* If no campaign exists */}
          {!activeCamp ? (
            <div className="p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl space-y-6">
              <span className="text-5xl">🏥</span>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Start Your Campaign</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  You have not created any fundraising campaigns yet. Tap below to launch your medical fundraising request.
                </p>
              </div>
              <Link
                to="/create"
                className="inline-flex px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold shadow-md"
              >
                Create Fundraiser Campaign
              </Link>
            </div>
          ) : (
            // If campaign exists
            <div className="space-y-8">
              
              {/* Active Tab: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* Status banner */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Goal Card */}
                    <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Goal Target</p>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">₹{activeCamp.goalAmount.toLocaleString('en-IN')}</h3>
                    </div>

                    {/* Raised Card */}
                    <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Raised</p>
                      <h3 className="text-xl font-black text-secondary mt-1">₹{activeCamp.raisedAmount.toLocaleString('en-IN')}</h3>
                    </div>

                    {/* Status Badge card */}
                    <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Auditing status</p>
                        <h4 className="text-xs font-extrabold capitalize mt-1 text-slate-900 dark:text-white">
                          {activeCamp.status}
                        </h4>
                      </div>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800">
                        {activeCamp.status === 'approved' && <CheckCircle2 className="w-5 h-5 text-success animate-pulse" />}
                        {activeCamp.status === 'pending' && <Clock className="w-5 h-5 text-amber-500" />}
                        {activeCamp.status === 'rejected' && <AlertCircle className="w-5 h-5 text-error" />}
                      </div>
                    </div>
                  </div>

                  {/* Graphical chart panel */}
                  <div className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                    <div className="flex justify-between items-center mb-6">
                      <div className="space-y-0.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Donation Velocities</h3>
                        <p className="text-[10px] text-slate-400">Track donation flow over the past week</p>
                      </div>
                    </div>
                    
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                              <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                          <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                          <YAxis stroke="#94a3b8" fontSize={10} />
                          <Tooltip 
                            contentStyle={{ 
                              background: 'rgba(15, 23, 42, 0.95)', 
                              border: 'none', 
                              borderRadius: '12px',
                              color: 'white',
                              fontSize: '11px'
                            }} 
                          />
                          <Area type="monotone" dataKey="amount" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorAmount)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Recent Donations received List */}
                  <div className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Donor logs</h3>
                    
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {myDonations.length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-6">No donations recorded yet.</p>
                      ) : (
                        myDonations.map((d) => (
                          <div key={d.id} className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0 text-xs">
                            <div>
                              <p className="font-bold text-slate-800 dark:text-slate-200">{d.donorName}</p>
                              {d.message && <p className="text-[10px] text-slate-400 mt-0.5">"{d.message}"</p>}
                            </div>
                            <div className="text-right">
                              <p className="font-extrabold text-slate-900 dark:text-white">₹{d.amount.toLocaleString('en-IN')}</p>
                              <span className="text-[9px] text-slate-400">{new Date(d.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Active Tab: Documents */}
              {activeTab === 'documents' && (
                <div className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Medical Audit Files</h3>
                    <p className="text-[10px] text-slate-400">Attached files verified by MEDHOPE admins</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Hospital Estimate", name: activeCamp.hospitalEstimate || "doc-estimate.pdf" },
                      { label: "Medical Report", name: activeCamp.medicalReport || "doc-report.pdf" },
                      { label: "Prescription", name: activeCamp.prescription || "doc-prescription.pdf" },
                      { label: "Aadhar Identity", name: activeCamp.aadhar || "doc-aadhar.pdf" }
                    ].map((doc, idx) => (
                      <div key={idx} className="p-4 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl flex justify-between items-center">
                        <div className="space-y-0.5">
                          <p className="font-bold text-xs text-slate-900 dark:text-white">{doc.label}</p>
                          <p className="text-[10px] text-slate-400">{doc.name}</p>
                        </div>
                        <span className="text-[10px] bg-secondary/15 text-secondary px-2.5 py-1 rounded-lg font-bold">Approved</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Tab: Withdraw */}
              {activeTab === 'withdraw' && (
                <div className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Withdrawal Clears</h3>
                    <p className="text-[10px] text-slate-400">Transfers are matching hospital invoices to prevent fraud.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Settled to Hospital</span>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">₹0</h3>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Available for Settle</span>
                      <h3 className="text-xl font-black text-primary">₹{activeCamp.raisedAmount.toLocaleString('en-IN')}</h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setWithdrawOpen(true)}
                    className="px-6 py-3.5 bg-primary text-white hover:bg-primary-dark rounded-xl text-xs font-bold transition shadow-md w-full sm:w-auto"
                  >
                    Request Direct Hospital Settlement
                  </button>
                </div>
              )}

            </div>
          )}

        </main>

      </div>

      {/* Withdraw Request Modal */}
      <AnimatePresence>
        {withdrawOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setWithdrawOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 max-w-md w-full rounded-3xl shadow-2xl z-20 space-y-5"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Hospital Invoice Settlement</h3>
                <p className="text-[10px] text-slate-400">Transfer funds to partner hospital account directly.</p>
              </div>

              <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Withdraw Amount (₹ INR)</label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder={`Max ₹${activeCamp?.raisedAmount}`}
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    max={activeCamp?.raisedAmount}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Hospital Bank Name</label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g. HDFC Apollo Hospital Escrow"
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Account Number</label>
                    <input
                      type="text"
                      value={bankAccount}
                      onChange={(e) => setBankAccount(e.target.value)}
                      placeholder="e.g. 50100222333"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">IFSC Code</label>
                    <input
                      type="text"
                      value={ifsc}
                      onChange={(e) => setIfsc(e.target.value)}
                      placeholder="e.g. HDFC0000123"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setWithdrawOpen(false)}
                    className="py-3 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-3 bg-primary text-white rounded-xl text-xs font-bold"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
