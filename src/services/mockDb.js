// Mock Database with localStorage persistence to guarantee that the application runs out-of-the-box

const INITIAL_CAMPAIGNS = [
  {
    id: "camp-001",
    patientName: "Baby Aarav Singh",
    age: 4,
    disease: "Acute Lymphoblastic Leukemia",
    hospital: "Apollo Hospital, Delhi",
    doctor: "Dr. Manoj Kumar",
    goalAmount: 1200000,
    raisedAmount: 845000,
    daysLeft: 12,
    emergency: true,
    status: "approved",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600",
    creatorId: "user-patient-1",
    dateCreated: "2026-06-15T10:00:00.000Z",
    hospitalEstimate: "doc-estimate-001.pdf",
    medicalReport: "doc-report-001.pdf",
    prescription: "doc-prescription-001.pdf",
    aadhar: "doc-aadhar-001.pdf",
    story: "Aarav is a bright 4-year-old child who was diagnosed with Acute Lymphoblastic Leukemia six months ago. His father, a shop assistant in Delhi, earns a modest wage that barely covers rent. Aarav needs urgent bone marrow transplant and heavy chemotherapy sessions. Apollo Hospital has scheduled the procedure, but we need to pay the remaining setup fees. Every donation brings us closer to saving our baby Aarav."
  },
  {
    id: "camp-002",
    patientName: "Karan Malhotra",
    age: 28,
    disease: "Chronic Kidney Disease (Stage 5)",
    hospital: "Max Healthcare, Mumbai",
    doctor: "Dr. Anjali Mehta",
    goalAmount: 850000,
    raisedAmount: 510000,
    daysLeft: 24,
    emergency: false,
    status: "approved",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=600",
    creatorId: "user-patient-2",
    dateCreated: "2026-06-18T14:30:00.000Z",
    hospitalEstimate: "doc-estimate-002.pdf",
    medicalReport: "doc-report-002.pdf",
    prescription: "doc-prescription-002.pdf",
    aadhar: "doc-aadhar-002.pdf",
    story: "Karan is a young software graduate who lost his job due to severe renal health failure. He requires regular hemodialysis three times a week while awaiting a matching kidney donor. The cost of operations, transplant pre-requisites, and medications has drained his family's lifetime savings. Your generous contribution will help keep him stable and cover his upcoming transplant surgery."
  },
  {
    id: "camp-003",
    patientName: "Meera Deshmukh",
    age: 45,
    disease: "Coronary Artery Bypass Graft (CABG)",
    hospital: "Fortis Hospital, Bangalore",
    doctor: "Dr. Vivek Murthy",
    goalAmount: 600000,
    raisedAmount: 230000,
    daysLeft: 6,
    emergency: true,
    status: "approved",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600",
    creatorId: "user-patient-3",
    dateCreated: "2026-06-20T08:00:00.000Z",
    hospitalEstimate: "doc-estimate-003.pdf",
    medicalReport: "doc-report-003.pdf",
    prescription: "doc-prescription-003.pdf",
    aadhar: "doc-aadhar-003.pdf",
    story: "Meera is a single mother of two teenagers working as a primary school tutor. She suffered a sudden major cardiac arrest last week. Doctors recommend an immediate double bypass surgery to restore coronary blood flow. Since she does not have corporate insurance, she has no means to gather 6 Lakhs in such a short window. Please support Meera for the sake of her children."
  },
  {
    id: "camp-004",
    patientName: "Siddharth Roy",
    age: 35,
    disease: "Severe Spine Trauma (Accident)",
    hospital: "Medanta - The Medicity, Gurgaon",
    doctor: "Dr. Sandeep Vaishya",
    goalAmount: 1500000,
    raisedAmount: 0,
    daysLeft: 30,
    emergency: true,
    status: "pending",
    image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600",
    creatorId: "user-patient-4",
    dateCreated: "2026-06-28T09:00:00.000Z",
    hospitalEstimate: "doc-estimate-004.pdf",
    medicalReport: "doc-report-004.pdf",
    prescription: "doc-prescription-004.pdf",
    aadhar: "doc-aadhar-004.pdf",
    story: "Siddharth met with a fatal road traffic accident while driving back from work. He has suffered multiple vertebral fractures causing temporary paralysis below the waist. Immediate micro-neuro surgery is required to relieve compression. His wife and elderly parents are seeking financial help to cover ICU charges and operation theatre expenses."
  }
];

const INITIAL_DONATIONS = [
  { id: "don-001", campaignId: "camp-001", donorName: "Amit Verma", amount: 15000, date: "2026-06-25T11:20:00.000Z", message: "Speedy recovery, little angel!" },
  { id: "don-002", campaignId: "camp-001", donorName: "Anonymous", amount: 5000, date: "2026-06-26T15:30:00.000Z", message: "God bless you." },
  { id: "don-003", campaignId: "camp-002", donorName: "Rohan Khanna", amount: 20000, date: "2026-06-27T18:10:00.000Z", message: "Karan, keep fighting! You have a long life ahead." },
  { id: "don-004", campaignId: "camp-003", donorName: "Priya Rao", amount: 1000, date: "2026-06-28T10:00:00.000Z", message: "Sending prayers to Meera ji." },
  { id: "don-005", campaignId: "camp-001", donorName: "Dr. Sarah Jenkins", amount: 10000, date: "2026-06-29T09:40:00.000Z", message: "Verified diagnosis, supporting the recovery." }
];

const INITIAL_NOTIFICATIONS = [
  { id: "notif-001", userId: "user-patient-1", title: "Campaign Approved", message: "Your campaign for Baby Aarav Singh has been approved by the admin team.", date: "2026-06-16T12:00:00.000Z", read: false },
  { id: "notif-002", userId: "user-patient-1", title: "New Donation", message: "Amit Verma donated ₹15,000 to your campaign.", date: "2026-06-25T11:20:00.000Z", read: false }
];

const INITIAL_USERS = [
  {
    uid: "user-admin-1",
    email: "admin@medhope.org",
    name: "Dr. Sarah Jenkins",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
    phone: "+91 98765 43210",
    aadhar: "1234-5678-9012"
  },
  {
    uid: "user-patient-1",
    email: "patient@gmail.com",
    name: "Rahul Sharma",
    role: "patient",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    phone: "+91 99988 87776",
    aadhar: "5555-6666-7777"
  },
  {
    uid: "user-donor-1",
    email: "donor@gmail.com",
    name: "Amit Verma",
    role: "donor",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    phone: "+91 88877 76655",
    aadhar: "9999-8888-7777"
  }
];

// Initialize localStorage if keys do not exist
const initLocalStorage = () => {
  if (!localStorage.getItem("medhope_campaigns")) {
    localStorage.setItem("medhope_campaigns", JSON.stringify(INITIAL_CAMPAIGNS));
  }
  if (!localStorage.getItem("medhope_donations")) {
    localStorage.setItem("medhope_donations", JSON.stringify(INITIAL_DONATIONS));
  }
  if (!localStorage.getItem("medhope_notifications")) {
    localStorage.setItem("medhope_notifications", JSON.stringify(INITIAL_NOTIFICATIONS));
  }
  if (!localStorage.getItem("medhope_users")) {
    localStorage.setItem("medhope_users", JSON.stringify(INITIAL_USERS));
  }
};

initLocalStorage();

// Helper to fetch data
const getStored = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setStored = (key, data) => localStorage.setItem(key, JSON.stringify(data));

export const mockDb = {
  // CAMPAIGNS
  getCampaigns: () => {
    return getStored("medhope_campaigns");
  },

  getCampaignById: (id) => {
    const campaigns = getStored("medhope_campaigns");
    return campaigns.find(c => c.id === id);
  },

  createCampaign: (campaignData, userId) => {
    const campaigns = getStored("medhope_campaigns");
    const newCamp = {
      id: `camp-${Math.floor(100000 + Math.random() * 900000)}`,
      ...campaignData,
      raisedAmount: 0,
      daysLeft: 30,
      status: "pending",
      creatorId: userId,
      dateCreated: new Date().toISOString()
    };
    campaigns.push(newCamp);
    setStored("medhope_campaigns", campaigns);

    // Notify admins
    const notifs = getStored("medhope_notifications");
    notifs.push({
      id: `notif-${Math.random()}`,
      userId: "user-admin-1",
      title: "New Campaign Pending Approval",
      message: `New campaign for ${newCamp.patientName} requires document verification.`,
      date: new Date().toISOString(),
      read: false
    });
    setStored("medhope_notifications", notifs);

    return newCamp;
  },

  updateCampaign: (campaignId, updatedFields) => {
    const campaigns = getStored("medhope_campaigns");
    const index = campaigns.findIndex(c => c.id === campaignId);
    if (index !== -1) {
      campaigns[index] = { ...campaigns[index], ...updatedFields };
      setStored("medhope_campaigns", campaigns);
      return campaigns[index];
    }
    return null;
  },

  approveCampaign: (campaignId) => {
    const campaigns = getStored("medhope_campaigns");
    const index = campaigns.findIndex(c => c.id === campaignId);
    if (index !== -1) {
      campaigns[index].status = "approved";
      setStored("medhope_campaigns", campaigns);

      // Notify the patient creator
      const notifs = getStored("medhope_notifications");
      notifs.push({
        id: `notif-${Math.random()}`,
        userId: campaigns[index].creatorId,
        title: "Campaign Approved! 🎉",
        message: `Your fundraiser for ${campaigns[index].patientName} is now live.`,
        date: new Date().toISOString(),
        read: false
      });
      setStored("medhope_notifications", notifs);
      return campaigns[index];
    }
    return null;
  },

  rejectCampaign: (campaignId) => {
    const campaigns = getStored("medhope_campaigns");
    const index = campaigns.findIndex(c => c.id === campaignId);
    if (index !== -1) {
      campaigns[index].status = "rejected";
      setStored("medhope_campaigns", campaigns);

      // Notify patient creator
      const notifs = getStored("medhope_notifications");
      notifs.push({
        id: `notif-${Math.random()}`,
        userId: campaigns[index].creatorId,
        title: "Campaign Rejected",
        message: `Your campaign for ${campaigns[index].patientName} was rejected. Please review your medical documents.`,
        date: new Date().toISOString(),
        read: false
      });
      setStored("medhope_notifications", notifs);
      return campaigns[index];
    }
    return null;
  },

  // DONATIONS
  getDonations: () => {
    return getStored("medhope_donations");
  },

  getDonationsByCampaign: (campaignId) => {
    const donations = getStored("medhope_donations");
    return donations.filter(d => d.campaignId === campaignId);
  },

  addDonation: (campaignId, amount, donorName, message) => {
    const donations = getStored("medhope_donations");
    const newDonation = {
      id: `don-${Math.floor(100000 + Math.random() * 900000)}`,
      campaignId,
      amount: Number(amount),
      donorName: donorName || "Anonymous",
      message: message || "",
      date: new Date().toISOString()
    };
    donations.push(newDonation);
    setStored("medhope_donations", donations);

    // Update campaign raisedAmount
    const campaigns = getStored("medhope_campaigns");
    const campIdx = campaigns.findIndex(c => c.id === campaignId);
    if (campIdx !== -1) {
      campaigns[campIdx].raisedAmount = Number(campaigns[campIdx].raisedAmount || 0) + Number(amount);
      setStored("medhope_campaigns", campaigns);

      // Notify the patient creator
      const notifs = getStored("medhope_notifications");
      notifs.push({
        id: `notif-${Math.random()}`,
        userId: campaigns[campIdx].creatorId,
        title: "New Contribution",
        message: `${newDonation.donorName} donated ₹${Number(amount).toLocaleString('en-IN')} to ${campaigns[campIdx].patientName}'s campaign.`,
        date: new Date().toISOString(),
        read: false
      });
      setStored("medhope_notifications", notifs);
    }

    return newDonation;
  },

  // USERS
  getUsers: () => {
    return getStored("medhope_users");
  },

  createUser: (uid, email, name, role) => {
    const users = getStored("medhope_users");
    const newUser = {
      uid,
      email,
      name,
      role: role || "donor", // Default to donor
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      phone: "",
      aadhar: ""
    };
    users.push(newUser);
    setStored("medhope_users", users);
    return newUser;
  },

  updateUser: (uid, updatedFields) => {
    const users = getStored("medhope_users");
    const index = users.findIndex(u => u.uid === uid);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedFields };
      setStored("medhope_users", users);
      return users[index];
    }
    return null;
  },

  getUserByUid: (uid) => {
    const users = getStored("medhope_users");
    return users.find(u => u.uid === uid);
  },

  // NOTIFICATIONS
  getNotifications: (userId) => {
    const notifs = getStored("medhope_notifications");
    return notifs.filter(n => n.userId === userId).sort((a,b) => new Date(b.date) - new Date(a.date));
  },

  markNotificationsRead: (userId) => {
    const notifs = getStored("medhope_notifications");
    const updated = notifs.map(n => n.userId === userId ? { ...n, read: true } : n);
    setStored("medhope_notifications", updated);
  }
};
