import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { 
  Heart, Calendar, Target, Award, ShieldCheck, Share2, Eye, Download, Info, Check, User 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CampaignDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { campaigns, donations, makeDonation } = useDatabase();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('story'); // story, documents
  const [donationAmount, setDonationAmount] = useState('500');
  const [donorName, setDonorName] = useState(currentUser?.name || '');
  const [donationMsg, setDonationMsg] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  // Payment Form States
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('user@upi');
  const [processing, setProcessing] = useState(false);

  const campaign = campaigns.find((c) => c.id === id);
  const campaignDonations = donations.filter((d) => d.campaignId === id);

  useEffect(() => {
    // If donate=true parameter is in URL, set focus/scroll or open donation widget
    if (searchParams.get('donate') === 'true') {
      const widget = document.getElementById('donation-widget');
      if (widget) {
        widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [searchParams, loading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <LoadingSkeleton type="text" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <span className="text-4xl">⚠️</span>
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Campaign Not Found</h2>
        <button onClick={() => navigate('/campaigns')} className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-semibold">
          Browse Campaigns
        </button>
      </div>
    );
  }

  const percentage = Math.min(Math.round((campaign.raisedAmount / campaign.goalAmount) * 100), 100);

  const handlePresetSelect = (amount) => {
    setDonationAmount(amount);
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    if (!donationAmount || Number(donationAmount) <= 0) {
      showToast("Please enter a valid donation amount", "error");
      return;
    }
    setPaymentOpen(true);
  };

  const processPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      // Execute DB Transaction
      makeDonation(
        campaign.id,
        donationAmount,
        isAnonymous ? "Anonymous" : donorName || "Anonymous",
        donationMsg
      );
      
      setProcessing(false);
      setPaymentOpen(false);
      setThankYouOpen(true);
      showToast(`Successfully contributed ₹${Number(donationAmount).toLocaleString('en-IN')}!`, "success");
      
      // Reset inputs
      setDonationMsg('');
      setDonationAmount('500');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Upper Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column: Media, Progress, Tab Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Header patient banner */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {campaign.emergency && (
                <span className="bg-error text-white text-[10px] font-bold uppercase px-3 py-1 rounded-lg">Emergency</span>
              )}
              <span className="bg-secondary text-white text-[10px] font-bold uppercase px-3 py-1 rounded-lg">Verified Case</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Help {campaign.patientName} recover from {campaign.disease.split('(')[0]}
            </h1>
          </div>

          {/* Main Visual Image */}
          <div className="h-64 sm:h-96 w-full rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img src={campaign.image} alt={campaign.patientName} className="w-full h-full object-cover" />
          </div>

          {/* Mobile progress indicators */}
          <div className="lg:hidden p-5 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-3.5">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">₹{campaign.raisedAmount.toLocaleString('en-IN')}</span>
                <span className="text-[11px] text-slate-400 font-medium block">raised of ₹{campaign.goalAmount.toLocaleString('en-IN')} target</span>
              </div>
              <span className="text-base font-extrabold text-primary">{percentage}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-secondary h-full" style={{ width: `${percentage}%` }} />
            </div>
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>Goal: ₹{campaign.goalAmount.toLocaleString('en-IN')}</span>
              <span>{campaign.daysLeft} Days Left</span>
            </div>
          </div>

          {/* Tab buttons */}
          <div className="border-b border-slate-100 dark:border-slate-800/80 flex space-x-6">
            <button
              onClick={() => setActiveTab('story')}
              className={`pb-4 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'story'
                  ? 'border-b-2 border-primary text-primary dark:text-primary-light'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Patient Story
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`pb-4 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'documents'
                  ? 'border-b-2 border-primary text-primary dark:text-primary-light'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Documents & Audit
            </button>
          </div>

          {/* Tab Content rendering */}
          <div className="space-y-6 text-slate-600 dark:text-slate-400 text-xs sm:text-[13px] leading-relaxed">
            {activeTab === 'story' ? (
              <div className="space-y-4">
                <p className="whitespace-pre-line">{campaign.story}</p>
                <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">Medical Care Team</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-400">Hospital Partner</p>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{campaign.hospital}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Attending Doctor</p>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{campaign.doctor}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <p>
                  To maintain 100% transparency, we share audited documents. Every report is audited by our board doctors.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl flex justify-between items-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs text-slate-900 dark:text-white">Hospital Estimate Bill</p>
                      <p className="text-[10px] text-slate-400">{campaign.hospitalEstimate}</p>
                    </div>
                    <button className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-primary hover:bg-primary/10 transition">
                      <Download className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <div className="p-4 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl flex justify-between items-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs text-slate-900 dark:text-white">Prescription File</p>
                      <p className="text-[10px] text-slate-400">{campaign.prescription}</p>
                    </div>
                    <button className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-primary hover:bg-primary/10 transition">
                      <Download className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <div className="p-4 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl flex justify-between items-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs text-slate-900 dark:text-white">Medical Diagnosis Certificate</p>
                      <p className="text-[10px] text-slate-400">{campaign.medicalReport}</p>
                    </div>
                    <button className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-primary hover:bg-primary/10 transition">
                      <Download className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <div className="p-4 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl flex justify-between items-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs text-slate-900 dark:text-white">Aadhar Proof Identity</p>
                      <p className="text-[10px] text-slate-400">{campaign.aadhar}</p>
                    </div>
                    <button className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-primary hover:bg-primary/10 transition">
                      <Download className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Donation Form Panel (Desktop Sticky) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Donation Progress widget */}
          <div
            id="donation-widget"
            className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 backdrop-blur-md shadow-premium space-y-5"
          >
            {/* Desktop progress labels */}
            <div className="hidden lg:block space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-2xl font-black text-slate-900 dark:text-white">₹{campaign.raisedAmount.toLocaleString('en-IN')}</span>
                <span className="text-base font-extrabold text-primary">{percentage}%</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">raised of ₹{campaign.goalAmount.toLocaleString('en-IN')} target</p>
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary h-full" style={{ width: `${percentage}%` }} />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>Goal: ₹{campaign.goalAmount.toLocaleString('en-IN')}</span>
                <span>{campaign.daysLeft} Days Left</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleDonateSubmit} className="space-y-4 pt-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Contribution Size</label>
              
              {/* Presets */}
              <div className="grid grid-cols-4 gap-2">
                {['100', '500', '1000', '2000'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handlePresetSelect(amt)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      donationAmount === amt
                        ? 'bg-primary border-primary text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                <input
                  type="number"
                  placeholder="Custom Amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              {/* Supporter Details */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Donor Name</label>
                <input
                  type="text"
                  placeholder="Your Name (E.g. Amit Verma)"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  disabled={isAnonymous}
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-40"
                  required={!isAnonymous}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Blessing Message (Optional)</label>
                <textarea
                  placeholder="E.g. Get well soon! Prayers from our family."
                  value={donationMsg}
                  onChange={(e) => setDonationMsg(e.target.value)}
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 h-16 resize-none"
                />
              </div>

              {/* Anonymous Check */}
              <label className="flex items-center space-x-2.5 cursor-pointer pt-1 select-none">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={() => setIsAnonymous(!isAnonymous)}
                  className="rounded border-slate-300 text-primary focus:ring-primary w-4.5 h-4.5"
                />
                <span className="text-xs text-slate-500 font-medium">Keep my donation anonymous</span>
              </label>

              {/* Big Donate Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:from-primary-dark text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-primary/10 transition mt-2"
              >
                Proceed to Secure Payment
              </button>
            </form>
          </div>

          {/* Quick Actions Panel (Share, QR) */}
          <div className="p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex justify-between gap-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                showToast("Campaign URL copied to clipboard!", "success");
              }}
              className="flex-grow py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 transition flex items-center justify-center space-x-1.5"
            >
              <Share2 className="w-4 h-4 text-slate-400" />
              <span>Share Link</span>
            </button>
            <button
              onClick={() => setQrOpen(true)}
              className="flex-grow py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 transition flex items-center justify-center space-x-1.5"
            >
              <Eye className="w-4 h-4 text-slate-400" />
              <span>QR Code</span>
            </button>
          </div>

          {/* Recent Donations List widget */}
          <div className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Recent Contributions ({campaignDonations.length})
            </h4>
            <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
              {campaignDonations.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">Be the first to donate!</p>
              ) : (
                campaignDonations.map((d) => (
                  <div key={d.id} className="flex items-start space-x-3 text-xs leading-snug">
                    <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex justify-center items-center flex-shrink-0 text-[10px] font-bold text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-baseline w-full">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{d.donorName}</span>
                        <span className="font-extrabold text-slate-900 dark:text-white pl-4">₹{d.amount.toLocaleString('en-IN')}</span>
                      </div>
                      {d.message && <p className="text-[11px] text-slate-400 italic">"{d.message}"</p>}
                      <span className="text-[9px] text-slate-400 block">{new Date(d.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* MODALS */}
      
      {/* 1. QR Code Modal */}
      <AnimatePresence>
        {qrOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQrOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 max-w-sm w-full rounded-3xl shadow-2xl text-center space-y-6 z-20"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Scan & Share Campaign</h3>
              
              {/* Simulated QR Code using CSS grid & SVG */}
              <div className="w-48 h-48 mx-auto border-4 border-slate-100 dark:border-slate-800 p-2.5 rounded-2xl bg-white flex justify-center items-center">
                <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100">
                  <path fill="currentColor" d="M0,0h40v40H0V0zm10,10v20h20V10H10z M60,0h40v40H60V0zm10,10v20h20V10H70z M0,60h40v40H0V60zm10,10v20h20V70H10z M60,60h10v10H60V60z M80,60h20v10H80V60z M70,70h10v10H70V70z M90,70h10v20H90V70z M60,80h10v20H60V80z M80,80h10v10H80V80z M70,90h20v10H70V90z" />
                </svg>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{campaign.patientName}</p>
                <p className="text-[10px] text-slate-400">{campaign.disease}</p>
              </div>

              <button
                onClick={() => setQrOpen(false)}
                className="px-6 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold hover:bg-slate-50 transition w-full"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Payment Modal (Demo Gateway) */}
      <AnimatePresence>
        {paymentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPaymentOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 max-w-md w-full rounded-3xl shadow-2xl z-20 space-y-6"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Demo Gateway Secure Pay</h3>
                  <p className="text-[10px] text-slate-400">Select payment channel and input simulation</p>
                </div>
                <div className="text-right">
                  <span className="text-base font-black text-slate-900 dark:text-white">₹{Number(donationAmount).toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Payment methods toggler */}
              <div className="grid grid-cols-2 gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 text-xs font-bold rounded-xl border transition ${
                    paymentMethod === 'upi'
                      ? 'bg-primary/5 border-primary text-primary'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  UPI (Paytm/GPay)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 text-xs font-bold rounded-xl border transition ${
                    paymentMethod === 'card'
                      ? 'bg-primary/5 border-primary text-primary'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  Credit / Debit Card
                </button>
              </div>

              {/* Pay Form inputs */}
              <div className="space-y-4 min-h-[120px]">
                {paymentMethod === 'upi' ? (
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Virtual Payment ID (UPI ID)</label>
                    <input
                      type="text"
                      placeholder="e.g. name@okhdfcbank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Card Number</label>
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="12/29"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">CVV</label>
                        <input
                          type="password"
                          placeholder="123"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentOpen(false)}
                  className="py-3 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-xl text-xs font-bold"
                  disabled={processing}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={processPayment}
                  disabled={processing}
                  className="py-3 bg-success hover:bg-success-dark text-white rounded-xl text-xs font-bold transition flex justify-center items-center shadow-lg shadow-success/10"
                >
                  {processing ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <span>Confirm Pay</span>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Thank You Confetti / Success Modal */}
      <AnimatePresence>
        {thankYouOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setThankYouOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 max-w-sm w-full rounded-3xl shadow-2xl text-center space-y-6 z-20"
            >
              {/* Confetti element simulated via floating circles */}
              <div className="relative w-20 h-20 mx-auto flex justify-center items-center bg-success/15 text-success rounded-full">
                <Check className="w-10 h-10" />
                <span className="absolute top-1 left-2 w-2 h-2 bg-accent rounded-full animate-ping" />
                <span className="absolute bottom-1 right-2 w-3.5 h-3.5 bg-primary rounded-full animate-bounce" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Life Saved! Thank You!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your generous transaction was approved instantly. We have logged the records and notified the patient team.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setThankYouOpen(false)}
                className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition shadow-md"
              >
                Go Back
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
