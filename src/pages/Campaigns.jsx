import React, { useState, useEffect } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import CampaignCard from '../components/CampaignCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Search, SlidersHorizontal, Activity } from 'lucide-react';

export default function Campaigns() {
  const { campaigns } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('percentage'); // percentage, goal, raised, days
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load for aesthetic skeleton loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'all', label: 'All Cases' },
    { id: 'cancer', label: 'Leukemia / Cancer' },
    { id: 'heart', label: 'Cardiac Care' },
    { id: 'kidney', label: 'Renal / Kidney' },
    { id: 'accident', label: 'Trauma & Accident' }
  ];

  // Filtering Logic
  const filteredCampaigns = campaigns
    .filter(c => c.status === 'approved')
    .filter(c => {
      const matchSearch = 
        c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.hospital.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (selectedCategory === 'all') return matchSearch;
      if (selectedCategory === 'cancer') return matchSearch && c.disease.toLowerCase().includes('leukemia') || c.disease.toLowerCase().includes('cancer');
      if (selectedCategory === 'heart') return matchSearch && c.disease.toLowerCase().includes('bypass') || c.disease.toLowerCase().includes('heart') || c.disease.toLowerCase().includes('coronary');
      if (selectedCategory === 'kidney') return matchSearch && c.disease.toLowerCase().includes('kidney') || c.disease.toLowerCase().includes('renal');
      if (selectedCategory === 'accident') return matchSearch && c.disease.toLowerCase().includes('accident') || c.disease.toLowerCase().includes('spine') || c.disease.toLowerCase().includes('trauma');
      
      return matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'percentage') {
        const pctA = a.raisedAmount / a.goalAmount;
        const pctB = b.raisedAmount / b.goalAmount;
        return pctB - pctA;
      }
      if (sortBy === 'goal') return b.goalAmount - a.goalAmount;
      if (sortBy === 'raised') return b.raisedAmount - a.raisedAmount;
      if (sortBy === 'days') return a.daysLeft - b.daysLeft;
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen">
      {/* Page Title */}
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Active Campaigns</h1>
        <p className="text-xs text-slate-400">
          Browse and support patients seeking critical medical aid. Filter by department or search specific hospital cases.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Search */}
        <div className="relative md:col-span-6 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Patient Name, Disease, Hospital..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-xs rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/10 transition"
          />
        </div>

        {/* Sort select */}
        <div className="relative md:col-span-3 w-full">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-3 text-xs rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/10 transition cursor-pointer appearance-none"
          >
            <option value="percentage">Sort by: Progress (%)</option>
            <option value="goal">Sort by: Goal Target</option>
            <option value="raised">Sort by: Amount Raised</option>
            <option value="days">Sort by: Days Left</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            ▼
          </div>
        </div>

        {/* Category toggler indicator info */}
        <div className="hidden md:flex md:col-span-3 items-center space-x-2 text-xs font-semibold text-slate-400 dark:text-slate-500 justify-end">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <span>Active Cases: {filteredCampaigns.length}</span>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4.5 py-2.5 rounded-full text-xs font-semibold transition flex-shrink-0 focus:outline-none ${
              selectedCategory === cat.id
                ? 'bg-primary text-white shadow-md shadow-primary/10'
                : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/80'
            }`}
          >
            {cat.id !== 'all' && <Activity className="w-3.5 h-3.5 mr-1.5 inline text-secondary-light" />}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid List */}
      {loading ? (
        <LoadingSkeleton type="card" count={3} />
      ) : filteredCampaigns.length === 0 ? (
        <div className="text-center py-20 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800/80 space-y-4">
          <span className="text-4xl">🔍</span>
          <h3 className="text-sm font-bold text-slate-700 dark:text-white">No campaigns found</h3>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Try adjusting your search criteria or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {filteredCampaigns.map((camp) => (
            <CampaignCard key={camp.id} campaign={camp} />
          ))}
        </div>
      )}
    </div>
  );
}
