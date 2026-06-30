import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDb } from '../services/mockDb';
import { useAuth } from './AuthContext';

const DatabaseContext = createContext();

export function useDatabase() {
  return useContext(DatabaseContext);
}

export function DatabaseProvider({ children }) {
  const { currentUser } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [donations, setDonations] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Fetch campaigns, donations, notifications
  const refreshData = () => {
    setCampaigns(mockDb.getCampaigns());
    setDonations(mockDb.getDonations());
    if (currentUser) {
      setNotifications(mockDb.getNotifications(currentUser.uid));
    } else {
      setNotifications([]);
    }
  };

  useEffect(() => {
    refreshData();
  }, [currentUser]);

  // Periodic refresher (simulated background activities)
  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, [currentUser]);

  // Add Campaign
  const createCampaign = (campaignData) => {
    if (!currentUser) return null;
    const newCamp = mockDb.createCampaign(campaignData, currentUser.uid);
    refreshData();
    return newCamp;
  };

  // Admin Approve
  const approveCampaign = (campaignId) => {
    const approved = mockDb.approveCampaign(campaignId);
    refreshData();
    return approved;
  };

  // Admin Reject
  const rejectCampaign = (campaignId) => {
    const rejected = mockDb.rejectCampaign(campaignId);
    refreshData();
    return rejected;
  };

  // Donate
  const makeDonation = (campaignId, amount, donorName, message) => {
    const donation = mockDb.addDonation(campaignId, amount, donorName, message);
    refreshData();
    return donation;
  };

  // Mark all user notifications as read
  const markNotificationsAsRead = () => {
    if (currentUser) {
      mockDb.markNotificationsRead(currentUser.uid);
      refreshData();
    }
  };

  const value = {
    campaigns,
    donations,
    notifications,
    refreshData,
    createCampaign,
    approveCampaign,
    rejectCampaign,
    makeDonation,
    markNotificationsAsRead
  };

  return (
    <DatabaseContext.Provider value={value}>
      {children}
    </DatabaseContext.Provider>
  );
}
