import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import CampaignCard from '../components/CampaignCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { 
  Heart, Shield, Flame, Activity, Clock, CheckCircle2, UserCheck, ArrowRight, ShieldCheck, ArrowUpRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();
  const { campaigns } = useDatabase();
  const howItWorksRef = useRef(null);

  // Filter approved campaigns to show on homepage
  const featuredCampaigns = campaigns
    .filter(c => c.status === 'approved')
    .slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const steps = [
    {
      step: "01",
      title: "Patient Registers",
      desc: "Patient or relative registers on MEDHOPE with standard credentials."
    },
    {
      step: "02",
      title: "Submit Medical Docs",
      desc: "Upload bills, hospital estimating letter, prescription, and patient's ID proof."
    },
    {
      step: "03",
      title: "Admin Panel Audits",
      desc: "Our verified hospital network inspects diagnosis reports and approves campaign."
    },
    {
      step: "04",
      title: "Live Campaign Shares",
      desc: "The fundraiser is published. Share QR code on social channels."
    },
    {
      step: "05",
      title: "Receive Donor Gifts",
      desc: "Verified donors deposit contributions securely to the platform escrow."
    },
    {
      step: "06",
      title: "Treatment Completed",
      desc: "Funds are directly released to partner hospital bills. Patient recovers."
    }
  ];

  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
      title: "Verified Campaigns",
      desc: "Rigorous checking processes verify every medical case and identity documentation."
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: "Secure Deposits",
      desc: "Encrypted payment pipelines with transparent tracking of every single rupee."
    },
    {
      icon: <Flame className="w-6 h-6 text-accent" />,
      title: "Emergency Boosting",
      desc: "Crucial cases are labeled 'Emergency' to increase display ranking."
    },
    {
      icon: <Activity className="w-6 h-6 text-emerald-500" />,
      title: "Direct Hospital Clearings",
      desc: "Contributions are settled directly with hospital billing systems for fraud prevention."
    }
  ];

  const partners = [
    { name: "Apollo Hospitals", logo: "🏥 Apollo" },
    { name: "Max Healthcare", logo: "🏥 Max" },
    { name: "Fortis Hospitals", logo: "🏥 Fortis" },
    { name: "Medanta Medicity", logo: "🏥 Medanta" },
    { name: "Manipal Hospital", logo: "🏥 Manipal" }
  ];

  const testimonials = [
    {
      quote: "MEDHOPE helped us gather 8 Lakhs for my father's bypass surgery in just 4 days. The direct hospital settlement was completely hassle-free.",
      author: "Sneha Patil",
      role: "Patient's Daughter",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
    },
    {
      quote: "As a donor, verification is my top priority. Knowing that every medical document is audited by doctors gives me ultimate confidence.",
      author: "Rajesh Sharma",
      role: "Monthly Supporter",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100"
    }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-20 overflow-x-hidden bg-mesh transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 md:pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Glow Blurs */}
        <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="space-y-6 md:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary dark:text-primary-light text-xs font-semibold"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
              <span>Medical Emergency Crowdfunding</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              Together We Can <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Save Innocent Lives
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed"
            >
              Raise medical funds easily for major health procedures. Fully verified patients, instant withdrawals, and direct settlements to hospital billing desks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => navigate('/create')}
                className="px-7 py-3.5 text-xs font-bold text-white bg-primary hover:bg-primary-dark rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-200"
              >
                Start Fundraiser
              </button>
              <button
                onClick={() => navigate('/campaigns')}
                className="px-7 py-3.5 text-xs font-bold border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all duration-200 flex items-center"
              >
                <span>Donate Now</span>
                <ArrowRight className="w-4 h-4 ml-2 text-slate-500" />
              </button>
            </motion.div>
          </div>

          {/* Hero interactive grid/cards */}
          <div className="relative md:col-span-5 h-[400px] flex justify-center items-center">
            {/* Background floating decor */}
            <div className="absolute w-64 h-64 border border-dashed border-slate-200 dark:border-slate-800 rounded-full -z-10 animate-spin-slow" />

            {/* Main Floating patient mock card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute w-72 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-2xl space-y-4 animate-float-slow"
            >
              <div className="h-40 rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400"
                  alt="Aarav Singh"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-extrabold text-secondary tracking-widest">Pediatric Cancer</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex justify-between">
                  <span>Baby Aarav Singh</span>
                  <span className="text-primary">85%</span>
                </h4>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full" style={{ width: '85%' }} />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Goal: ₹12L</span>
                <span>Raised: ₹8.4L</span>
              </div>
            </motion.div>

            {/* Accent Floating statistics */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-2 -left-2 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 shadow-xl flex items-center space-x-3.5 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex justify-center items-center">
                <Shield className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-medium">Platform Trust</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white">100% Medical Audit</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY / STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center"
        >
          <motion.div variants={itemVariants} className="space-y-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              <AnimatedCounter value={280} suffix="+" />
            </h2>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Verified Hospitals</p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              <AnimatedCounter value={1250} suffix="+" />
            </h2>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Patients Saved</p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              <AnimatedCounter value={15200} suffix="+" />
            </h2>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Verified Donors</p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              <AnimatedCounter value={15800000} prefix="₹" />
            </h2>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Money Raised</p>
          </motion.div>
        </motion.div>

        {/* Partners scroll */}
        <div className="mt-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Partner Hospital Networks</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-50 dark:opacity-40">
            {partners.map((p, idx) => (
              <span key={idx} className="text-sm font-semibold text-slate-600 dark:text-slate-400 tracking-wider">
                {p.logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Key Attributes</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Built for Secure Patient Crowdfunding
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            We provide safety, verification logs, and automated transparency controls for health contributors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-premium transition-all duration-300 flex flex-col space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/80 flex justify-center items-center shadow-sm">
                {feature.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{feature.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS TIMELINE */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Easy Timeline</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            A comprehensive, double-layer audited process ensures funds reach genuine hospital accounts safely.
          </p>
        </div>

        {/* Responsive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 shadow-sm space-y-4 relative flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <span className="text-3xl font-extrabold text-slate-200 dark:text-slate-800/80 leading-none">
                {step.step}
              </span>
              <div className="space-y-1 pt-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{step.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED CAMPAIGNS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-16">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Emergency Help</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Active Medical Emergencies
            </h2>
          </div>
          <button
            onClick={() => navigate('/campaigns')}
            className="px-5 py-2.5 text-xs font-bold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl hover:text-primary transition flex items-center"
          >
            <span>View All Campaigns</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        {featuredCampaigns.length === 0 ? (
          <div className="text-center p-12 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-500">No active campaigns at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {featuredCampaigns.map((camp) => (
              <CampaignCard key={camp.id} campaign={camp} />
            ))}
          </div>
        )}
      </section>

      {/* 6. TESTIMONIALS */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Impact Stories</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
              Loved by patients, <br />trusted by verified donors
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              We help families recover without the burden of catastrophic medical debts. Join us in making healthcare accessible.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-md shadow-sm space-y-6 flex flex-col justify-between"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center space-x-3">
                  <img src={t.avatar} alt={t.author} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">{t.author}</h5>
                    <p className="text-[10px] text-slate-400 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT / CTA BANNER */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 border border-primary/10 p-8 md:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
            Start A Life-Saving Campaign Today
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Create an emergency fundraiser account in 3 minutes. Our verification team is active 24/7 to audit and process medical cases.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/create')}
              className="px-6 py-3 text-xs font-bold text-white bg-primary hover:bg-primary-dark rounded-xl shadow-md transition"
            >
              Start Fundraiser
            </button>
            <button
              onClick={() => navigate('/campaigns')}
              className="px-6 py-3 text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:text-primary transition"
            >
              Support Existing
            </button>
          </div>
        </div>
      </section>
      
    </div>
  );
}
