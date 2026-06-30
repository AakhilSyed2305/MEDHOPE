import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../components/Toast';
import { 
  CheckCircle, XCircle, FileText, Search, UserCheck, ShieldCheck, Eye, HelpCircle, Activity 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
  const { campaigns, donations, approveCampaign, rejectCampaign } = useDatabase();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('pending'); // pending, all, donations
  const [searchTerm, setSearchTerm] = useState('');
  const [auditCamp, setAuditCamp] = useState(null); // Campaign being inspected in document viewer

  const pendingCampaigns = campaigns.filter(c => c.status === 'pending');
  const approvedCampaigns = campaigns.filter(c => c.status === 'approved');

  // Stats Computations
  const totalRaised = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalDonors = new Set(donations.map(d => d.donorName)).size;

  const handleApprove = (id) => {
    approveCampaign(id);
    showToast("Campaign approved and published successfully!", "success");
    setAuditCamp(null);
  };

  const handleReject = (id) => {
    rejectCampaign(id);
    showToast("Campaign rejected.", "error");
    setAuditCamp(null);
  };

  // Filter list depending on tab selection and search name
  const getFilteredList = () => {
    let baseList = [];
    if (activeTab === 'pending') baseList = pendingCampaigns;
    else if (activeTab === 'all') baseList = campaigns;
    
    return baseList.filter(c => 
      c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.hospital.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen">
      
      {/* Upper stats grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Admin Portal</h1>
            <p className="text-xs text-slate-400">Hospital Verification Desk & Clearing Administration</p>
          </div>
          <span className="bg-primary/10 text-primary dark:text-primary-light text-xs font-bold px-3 py-1.5 rounded-full">
            🛡️ Administrative Authority
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Pending Audit</span>
            <h3 className="text-xl font-black text-amber-500">{pendingCampaigns.length} Cases</h3>
          </div>
          <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Verified Cases</span>
            <h3 className="text-xl font-black text-secondary">{approvedCampaigns.length} Active</h3>
          </div>
          <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Escrow Cleared</span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">₹{totalRaised.toLocaleString('en-IN')}</h3>
          </div>
          <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Supporters</span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">{totalDonors} Members</h3>
          </div>
        </div>
      </div>

      {/* Main Panel layout */}
      <div className="p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-premium space-y-6">
        
        {/* Tab buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex space-x-6">
            <button
              onClick={() => { setActiveTab('pending'); setSearchTerm(''); }}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'pending'
                  ? 'border-b-2 border-primary text-primary dark:text-primary-light'
                  : 'text-slate-400 hover:text-slate-655'
              }`}
            >
              Approval Queue ({pendingCampaigns.length})
            </button>
            <button
              onClick={() => { setActiveTab('all'); setSearchTerm(''); }}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'all'
                  ? 'border-b-2 border-primary text-primary dark:text-primary-light'
                  : 'text-slate-400 hover:text-slate-655'
              }`}
            >
              All Campaigns ({campaigns.length})
            </button>
            <button
              onClick={() => setActiveTab('donations')}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'donations'
                  ? 'border-b-2 border-primary text-primary dark:text-primary-light'
                  : 'text-slate-400 hover:text-slate-655'
              }`}
            >
              System Donations Log ({donations.length})
            </button>
          </div>

          {activeTab !== 'donations' && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search patient..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          )}
        </div>

        {/* Tab body content rendering */}
        <div className="space-y-4">
          
          {activeTab === 'donations' ? (
            /* Donations list */
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Transaction ID</th>
                    <th className="py-3 px-4">Donor Name</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Campaign ID</th>
                    <th className="py-3 px-4">Settlement Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 text-slate-400">{d.id}</td>
                      <td className="py-3 px-4 text-slate-800 dark:text-slate-200">{d.donorName}</td>
                      <td className="py-3 px-4 text-slate-900 dark:text-white font-extrabold">₹{d.amount.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-4 text-primary">{d.campaignId}</td>
                      <td className="py-3 px-4 text-slate-400">{new Date(d.date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Campaigns lists */
            <div className="space-y-4">
              {getFilteredList().length === 0 ? (
                <div className="text-center py-12 text-xs text-slate-400">No campaigns found under this filter.</div>
              ) : (
                getFilteredList().map((camp) => (
                  <div
                    key={camp.id}
                    className="p-5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/30 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs"
                  >
                    <div className="flex items-center space-x-4">
                      <img src={camp.image} alt={camp.patientName} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-slate-900 dark:text-white">{camp.patientName}</h4>
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${
                            camp.status === 'approved' ? 'bg-success/15 text-success' : camp.status === 'pending' ? 'bg-amber-500/15 text-amber-600' : 'bg-error/15 text-error'
                          }`}>
                            {camp.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{camp.disease.split('(')[0]} | Goal: ₹{camp.goalAmount.toLocaleString('en-IN')}</p>
                        <p className="text-[10px] text-slate-400">🏨 {camp.hospital}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 w-full md:w-auto justify-end">
                      <button
                        onClick={() => setAuditCamp(camp)}
                        className="px-4.5 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 transition flex items-center space-x-1.5"
                      >
                        <Eye className="w-4 h-4 text-slate-400" />
                        <span>Inspect Audits</span>
                      </button>

                      {camp.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReject(camp.id)}
                            className="p-2 border border-error/20 bg-error/5 text-error rounded-xl hover:bg-error/10 transition"
                            title="Reject Case"
                          >
                            <XCircle className="w-4.5 h-4.5" />
                          </button>
                          <button
                            onClick={() => handleApprove(camp.id)}
                            className="p-2 border border-success/20 bg-success/5 text-success rounded-xl hover:bg-success/10 transition"
                            title="Approve & Publish Case"
                          >
                            <CheckCircle className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

        </div>

      </div>

      {/* Verification Document inspect Modal */}
      <AnimatePresence>
        {auditCamp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuditCamp(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 max-w-2xl w-full rounded-3xl shadow-2xl z-20 space-y-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block">Audit Document Viewer</span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">Inspecting: {auditCamp.patientName}</h3>
              </div>

              {/* Patient core profiles details */}
              <div className="grid grid-cols-2 gap-4 text-xs border-b border-slate-105 dark:border-slate-800 pb-4 leading-relaxed">
                <div>
                  <p className="text-[10px] text-slate-400">Diagnosis Disease</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{auditCamp.disease}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Treatment Goal</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">₹{auditCamp.goalAmount.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Hospital Partner</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{auditCamp.hospital}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Attending MD Doctor</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{auditCamp.doctor}</p>
                </div>
              </div>

              {/* Documents List */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Submitted Attachments</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  {[
                    { label: "Hospital Invoice Estimate", name: auditCamp.hospitalEstimate || "doc-estimate.pdf" },
                    { label: "Medical Diagnosis Certificate", name: auditCamp.medicalReport || "doc-report.pdf" },
                    { label: "Attending Doctor Prescription", name: auditCamp.prescription || "doc-prescription.pdf" },
                    { label: "Aadhar ID Proof", name: auditCamp.aadhar || "doc-aadhar.pdf" }
                  ].map((doc, idx) => (
                    <div key={idx} className="p-3 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-xl flex items-center justify-between">
                      <div className="truncate pr-4">
                        <p className="font-bold text-[11px] text-slate-805 dark:text-slate-200">{doc.label}</p>
                        <span className="text-[9px] text-slate-400 truncate block max-w-[160px]">{doc.name}</span>
                      </div>
                      <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); showToast(`Simulating download of ${doc.name}`, "info"); }}
                        className="p-1.5 bg-white dark:bg-slate-800 rounded-lg text-primary hover:bg-primary/5 transition"
                      >
                        <FileText className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions footer */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setAuditCamp(null)}
                  className="px-6 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition"
                >
                  Close Viewer
                </button>

                {auditCamp.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleReject(auditCamp.id)}
                      className="px-5 py-2.5 bg-error text-white rounded-xl text-xs font-bold shadow-md shadow-error/15"
                    >
                      Reject Audit Case
                    </button>
                    <button
                      onClick={() => handleApprove(auditCamp.id)}
                      className="px-5 py-2.5 bg-success text-white rounded-xl text-xs font-bold shadow-md shadow-success/15"
                    >
                      Approve & Publish Case
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
