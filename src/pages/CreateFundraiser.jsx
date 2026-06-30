import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { 
  ArrowLeft, ArrowRight, Upload, Sparkles, AlertCircle, FileText, CheckCircle2, ShieldCheck, Heart, User 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CreateFundraiser() {
  const navigate = useNavigate();
  const { createCampaign } = useDatabase();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);

  // Form States
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    phone: '',
    aadhar: '',
    disease: '',
    hospital: '',
    doctor: '',
    goalAmount: '',
    image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=600', // Default template
    story: '',
    emergency: false,
  });

  // Attached files list
  const [attachedFiles, setAttachedFiles] = useState({
    medicalReport: null,
    prescription: null,
    hospitalEstimate: null,
    aadharFile: null,
    photoFile: null
  });

  // File names to show mock attachment
  const [fileNames, setFileNames] = useState({
    medicalReport: '',
    prescription: '',
    hospitalEstimate: '',
    aadharFile: '',
    photoFile: ''
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFiles(prev => ({ ...prev, [fileType]: file }));
      setFileNames(prev => ({ ...prev, [fileType]: file.name }));
      showToast(`${file.name} attached successfully!`, "success");
    }
  };

  const nextStep = () => {
    // Basic fields validation per step
    if (step === 1) {
      if (!formData.patientName || !formData.age || !formData.phone || !formData.aadhar) {
        showToast("Please fill in all patient profile fields", "error");
        return;
      }
    }
    if (step === 2) {
      if (!formData.disease || !formData.hospital || !formData.doctor || !formData.goalAmount) {
        showToast("Please complete hospital and target goal details", "error");
        return;
      }
    }
    if (step === 3) {
      if (!fileNames.medicalReport || !fileNames.prescription || !fileNames.hospitalEstimate || !fileNames.aadharFile) {
        showToast("Please upload all four required audit documents", "error");
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.story || formData.story.length < 50) {
      showToast("Please write a detailed story of at least 50 characters", "error");
      return;
    }

    if (!currentUser) {
      showToast("Please login first to submit a fundraiser", "error");
      navigate('/login');
      return;
    }

    try {
      createCampaign({
        patientName: formData.patientName,
        age: parseInt(formData.age),
        phone: formData.phone,
        aadhar: formData.aadhar,
        disease: formData.disease,
        hospital: formData.hospital,
        doctor: formData.doctor,
        goalAmount: parseInt(formData.goalAmount),
        image: formData.image,
        story: formData.story,
        emergency: formData.emergency,
        hospitalEstimate: fileNames.hospitalEstimate,
        medicalReport: fileNames.medicalReport,
        prescription: fileNames.prescription,
      });

      showToast("Fundraiser campaign submitted for verification! 🎉", "success");
      // Check user role: if not patient, let's redirect them to dashboard (simulated as patient)
      if (currentUser.role === 'patient') {
        navigate('/dashboard');
      } else {
        navigate('/campaigns');
      }
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // Form step indicators
  const stepTitles = ["Patient Details", "Medical Specs", "Upload Audits", "Narrative Story"];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 min-h-screen">
      
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-primary transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Go Back</span>
      </button>

      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          Create Medical Fundraiser
          <Sparkles className="w-5 h-5 text-accent animate-pulse" />
        </h1>
        <p className="text-xs text-slate-400">
          Get approved quickly by filling out authentic details. Our hospital verification desk audits submittals within 24 hours.
        </p>
      </div>

      {/* Step Progress indicators */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 relative pt-2">
        {stepTitles.map((title, idx) => {
          const index = idx + 1;
          const isActive = step === index;
          const isCompleted = step > index;
          return (
            <div key={idx} className="space-y-2 text-center">
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    isActive ? 'bg-primary w-full' : isCompleted ? 'bg-secondary w-full' : 'w-0'
                  }`} 
                />
              </div>
              <span className={`text-[10px] font-bold block truncate transition ${
                isActive ? 'text-primary' : isCompleted ? 'text-secondary' : 'text-slate-400'
              }`}>
                {title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Interactive Form Panel */}
      <div className="p-6 sm:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-premium">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <AnimatePresence mode="wait">
            {/* Step 1: Patient details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b pb-2">Step 1: Patient Bio Profile</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Patient Full Name</label>
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleInputChange}
                      placeholder="e.g. Baby Aarav Singh"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Age (Years)</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="e.g. 4"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Mobile Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 99999 88888"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Patient's Aadhar Card Number</label>
                  <input
                    type="text"
                    name="aadhar"
                    value={formData.aadhar}
                    onChange={handleInputChange}
                    placeholder="e.g. 1234-5678-9012"
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2: Medical Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b pb-2">Step 2: Diagnosis & Funding Goal</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Medical Diagnosis (Disease)</label>
                    <input
                      type="text"
                      name="disease"
                      value={formData.disease}
                      onChange={handleInputChange}
                      placeholder="e.g. Stage-3 Hodgkin Lymphoma"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Goal Target (₹ INR)</label>
                    <input
                      type="number"
                      name="goalAmount"
                      value={formData.goalAmount}
                      onChange={handleInputChange}
                      placeholder="e.g. 800000"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Treatment Hospital Name & Branch</label>
                    <input
                      type="text"
                      name="hospital"
                      value={formData.hospital}
                      onChange={handleInputChange}
                      placeholder="e.g. Max Hospital, Saket, Delhi"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Attending Doctor Name</label>
                    <input
                      type="text"
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleInputChange}
                      placeholder="e.g. Dr. Ramesh Gupta"
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                </div>

                {/* Patient Banner Image Selector */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Patient Campaign Banner URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="Provide image link"
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Emergency checkbox */}
                <label className="flex items-center space-x-2.5 cursor-pointer pt-1 select-none">
                  <input
                    type="checkbox"
                    name="emergency"
                    checked={formData.emergency}
                    onChange={handleInputChange}
                    className="rounded border-slate-300 text-primary focus:ring-primary w-4.5 h-4.5"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-bold text-error">Mark as Emergency Campaign</span>
                </label>
              </motion.div>
            )}

            {/* Step 3: Document uploads */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b pb-2">Step 3: Document Verifications</h3>
                
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/10 text-[11px] text-amber-600 dark:text-amber-400 flex items-start space-x-2.5">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>
                    All files must be legible. Uploading fake documents will lead to instant account ban. PDF, PNG, JPG accepted.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Medical Certificate */}
                  <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-2xl relative text-center space-y-2">
                    <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                    <span className="text-[11px] font-bold block text-slate-800 dark:text-white">Medical Diagnosis Report</span>
                    <input
                      type="file"
                      id="medReport"
                      onChange={(e) => handleFileChange(e, 'medicalReport')}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {fileNames.medicalReport && (
                      <span className="text-[9px] text-secondary font-bold truncate block">{fileNames.medicalReport}</span>
                    )}
                  </div>

                  {/* Prescription */}
                  <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-2xl relative text-center space-y-2">
                    <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                    <span className="text-[11px] font-bold block text-slate-800 dark:text-white">Doctor Prescription Letter</span>
                    <input
                      type="file"
                      id="medPresc"
                      onChange={(e) => handleFileChange(e, 'prescription')}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {fileNames.prescription && (
                      <span className="text-[9px] text-secondary font-bold truncate block">{fileNames.prescription}</span>
                    )}
                  </div>

                  {/* Hospital estimate */}
                  <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-2xl relative text-center space-y-2">
                    <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                    <span className="text-[11px] font-bold block text-slate-800 dark:text-white">Hospital Cost Estimate Bill</span>
                    <input
                      type="file"
                      id="medEst"
                      onChange={(e) => handleFileChange(e, 'hospitalEstimate')}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {fileNames.hospitalEstimate && (
                      <span className="text-[9px] text-secondary font-bold truncate block">{fileNames.hospitalEstimate}</span>
                    )}
                  </div>

                  {/* ID Proof */}
                  <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-2xl relative text-center space-y-2">
                    <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                    <span className="text-[11px] font-bold block text-slate-800 dark:text-white">Aadhar ID (Identity Proof)</span>
                    <input
                      type="file"
                      id="medAadhar"
                      onChange={(e) => handleFileChange(e, 'aadharFile')}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {fileNames.aadharFile && (
                      <span className="text-[9px] text-secondary font-bold truncate block">{fileNames.aadharFile}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Medical Story Description */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b pb-2">Step 4: Detailed Medical Story</h3>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Write Story Narrative</label>
                  <textarea
                    name="story"
                    value={formData.story}
                    onChange={handleInputChange}
                    placeholder="Tell us about the patient's condition, family financial details, and how urgently you need funding... (Min 50 characters)"
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 h-44 resize-y leading-relaxed"
                    required
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Characters typed: {formData.story.length}</span>
                    <span>Min length: 50</span>
                  </div>
                </div>

                {/* Final preview panel */}
                <div className="border border-slate-100 dark:border-slate-800 p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Card Preview</h4>
                  <div className="flex items-center space-x-3 text-xs">
                    <img src={formData.image} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{formData.patientName || 'Patient Name'}</p>
                      <p className="text-[10px] text-slate-400">{formData.disease || 'Disease Description'}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-100 dark:border-slate-800/80">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-2.5 text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 transition flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold shadow-md shadow-primary/10 transition flex items-center space-x-1"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2.5 bg-success hover:bg-success-dark text-white rounded-xl text-xs font-bold shadow-md shadow-success/10 transition flex items-center space-x-1"
              >
                <span>Submit Campaign</span>
              </button>
            )}
          </div>

        </form>

      </div>

    </div>
  );
}
