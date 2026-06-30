import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../components/Toast';
import { 
  User, Mail, Phone, FileText, Heart, Shield, Edit2, Award, Calendar, ExternalLink 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const { campaigns, donations } = useDatabase();
  const { showToast } = useToast();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [aadhar, setAadhar] = useState(currentUser?.aadhar || '');
  const [isEditing, setIsEditing] = useState(false);

  // Filter user's specific history logs
  const myDonations = donations.filter(d => d.donorName === currentUser?.name);
  const myCampaigns = campaigns.filter(c => c.creatorId === currentUser?.uid);

  const handleUpdate = (e) => {
    e.preventDefault();
    try {
      updateProfile({
        name,
        phone,
        aadhar
      });
      setIsEditing(false);
      showToast("Profile details updated successfully!", "success");
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Personal info form */}
        <div className="lg:col-span-4 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm space-y-6">
          <div className="text-center space-y-3 relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-24 h-24 rounded-2xl mx-auto object-cover ring-4 ring-primary/10 bg-slate-50"
            />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{currentUser.name}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{currentUser.role} Account</p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 disabled:opacity-50 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Registered Email</label>
              <input
                type="email"
                value={currentUser.email}
                disabled
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/35 opacity-55 text-slate-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Phone Contact</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={!isEditing}
                placeholder="Not provided"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 disabled:opacity-50 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Aadhar verification ID</label>
              <input
                type="text"
                value={aadhar}
                onChange={(e) => setAadhar(e.target.value)}
                disabled={!isEditing}
                placeholder="Not provided"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 disabled:opacity-50 focus:outline-none"
              />
            </div>

            {isEditing ? (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/10"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="w-full py-2.5 bg-slate-105 hover:bg-slate-200 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex justify-center items-center space-x-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profile Info</span>
              </button>
            )}
          </form>
        </div>

        {/* Right Column: Donation and Campaign log lists */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: User's donations (If any) */}
          <div className="p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-premium space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
              <Heart className="w-4.5 h-4.5 text-primary" />
              <span>Donations Contributed ({myDonations.length})</span>
            </h4>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {myDonations.length === 0 ? (
                <p className="text-xs text-slate-400 py-4">You have not contributed to any campaigns yet.</p>
              ) : (
                myDonations.map((d) => (
                  <div key={d.id} className="flex justify-between items-center py-4 first:pt-0 last:pb-0 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200">Supported Patient Case</span>
                        <Link to={`/campaign/${d.campaignId}`} className="text-primary flex items-center hover:underline text-[10px]">
                          <span>View Campaign</span>
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </Link>
                      </div>
                      {d.message && <p className="text-[11px] text-slate-400 italic">"{d.message}"</p>}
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

          {/* Section 2: Patient's campaigns (If patient/any) */}
          {currentUser.role === 'patient' && (
            <div className="p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-premium space-y-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                <FileText className="w-4.5 h-4.5 text-primary" />
                <span>My Fundraising Requests ({myCampaigns.length})</span>
              </h4>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {myCampaigns.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4">No campaigns registered under this profile.</p>
                ) : (
                  myCampaigns.map((c) => (
                    <div key={c.id} className="flex justify-between items-center py-4 first:pt-0 last:pb-0 text-xs">
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{c.patientName}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{c.disease.split('(')[0]} | Goal: ₹{c.goalAmount.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase inline-block ${
                          c.status === 'approved' ? 'bg-success/15 text-success' : c.status === 'pending' ? 'bg-amber-500/15 text-amber-600' : 'bg-error/15 text-error'
                        }`}>
                          {c.status}
                        </span>
                        <p className="text-[10px] font-semibold text-slate-800 dark:text-slate-200">Raised: ₹{c.raisedAmount.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
