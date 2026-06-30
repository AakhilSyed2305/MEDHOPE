import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword as fbSignIn,
  createUserWithEmailAndPassword as fbCreateUser,
  signOut as fbSignOut,
  onAuthStateChanged as fbOnAuthStateChanged,
  signInWithPopup as fbSignInWithPopup
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../services/firebase';
import { mockDb } from '../services/mockDb';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up function
  async function signup(email, password, name, role) {
    if (isFirebaseConfigured) {
      const userCredential = await fbCreateUser(auth, email, password);
      const user = userCredential.user;
      
      // Save custom user profile in mockDb/local storage as firestore profile sync
      const profile = mockDb.createUser(user.uid, email, name, role);
      setCurrentUser(profile);
      return profile;
    } else {
      // Mock signup
      const mockUid = `mock-uid-${Math.floor(100000 + Math.random() * 900000)}`;
      const profile = mockDb.createUser(mockUid, email, name, role);
      
      // Save mock session
      localStorage.setItem("medhope_session_uid", mockUid);
      setCurrentUser(profile);
      return profile;
    }
  }

  // Login function
  async function login(email, password) {
    if (isFirebaseConfigured) {
      const userCredential = await fbSignIn(auth, email, password);
      const user = userCredential.user;
      
      // Get user role from Firestore/mockDb profile
      let profile = mockDb.getUserByUid(user.uid);
      if (!profile) {
        profile = mockDb.createUser(user.uid, email, email.split('@')[0], "donor");
      }
      setCurrentUser(profile);
      return profile;
    } else {
      // Mock login
      const users = mockDb.getUsers();
      const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      // Simple validation for demonstration: password matches (we accept matching passwords in seed or hardcoded checking)
      // Standard credentials are:
      // admin@medhope.org -> adminpassword (admin)
      // patient@gmail.com -> patientpassword (patient)
      // donor@gmail.com -> donorpassword (donor)
      let isValid = false;
      if (matchedUser) {
        if (email === "admin@medhope.org" && password === "adminpassword") isValid = true;
        else if (email === "patient@gmail.com" && password === "patientpassword") isValid = true;
        else if (email === "donor@gmail.com" && password === "donorpassword") isValid = true;
        else isValid = true; // For newly signed up users, let's accept any password for simplicity in presentation
      }
      
      if (isValid && matchedUser) {
        localStorage.setItem("medhope_session_uid", matchedUser.uid);
        setCurrentUser(matchedUser);
        return matchedUser;
      } else {
        throw new Error("Invalid email or password. Please use standard demo credentials.");
      }
    }
  }

  // Google Login function
  async function loginWithGoogle() {
    if (isFirebaseConfigured) {
      const userCredential = await fbSignInWithPopup(auth, googleProvider);
      const user = userCredential.user;
      
      let profile = mockDb.getUserByUid(user.uid);
      if (!profile) {
        profile = mockDb.createUser(user.uid, user.email, user.displayName || "Google User", "donor");
      }
      setCurrentUser(profile);
      return profile;
    } else {
      // Simulated Google sign in
      const mockUid = "mock-google-uid-888";
      let profile = mockDb.getUserByUid(mockUid);
      if (!profile) {
        profile = mockDb.createUser(mockUid, "google_donor@gmail.com", "Google Supporter", "donor");
      }
      localStorage.setItem("medhope_session_uid", mockUid);
      setCurrentUser(profile);
      return profile;
    }
  }

  // Logout function
  async function logout() {
    if (isFirebaseConfigured) {
      await fbSignOut(auth);
    }
    localStorage.removeItem("medhope_session_uid");
    setCurrentUser(null);
  }

  // Update profile attributes
  function updateProfile(updatedFields) {
    if (currentUser) {
      const updatedUser = mockDb.updateUser(currentUser.uid, updatedFields);
      setCurrentUser(updatedUser);
      return updatedUser;
    }
    return null;
  }

  useEffect(() => {
    let unsubscribe;
    if (isFirebaseConfigured) {
      unsubscribe = fbOnAuthStateChanged(auth, (user) => {
        if (user) {
          let profile = mockDb.getUserByUid(user.uid);
          if (!profile) {
            profile = mockDb.createUser(user.uid, user.email, user.email.split('@')[0], "donor");
          }
          setCurrentUser(profile);
        } else {
          setCurrentUser(null);
        }
        setLoading(false);
      });
    } else {
      // Simulated session recovery
      const savedUid = localStorage.getItem("medhope_session_uid");
      if (savedUid) {
        const profile = mockDb.getUserByUid(savedUid);
        if (profile) {
          setCurrentUser(profile);
        } else {
          localStorage.removeItem("medhope_session_uid");
        }
      }
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const value = {
    currentUser,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
