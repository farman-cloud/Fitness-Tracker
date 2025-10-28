 import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
 import apiClient from '../services/apiClient';
 import toast from 'react-hot-toast';

 const AuthContext = createContext(null);

 export const AuthProvider = ({ children }) => {
   const [authToken, setAuthToken] = useState(null);
   const [user, setUser] = useState(null);
   const [isLoading, setIsLoading] = useState(false);

    const logout = useCallback(() => {
     localStorage.removeItem('authToken');
     setAuthToken(null);
     setUser(null);
     delete apiClient.defaults.headers.common['Authorization'];
     console.log('Logged out, token removed.');
   }, []);

   const fetchUserProfile = useCallback(async (tokenToUse = authToken) => {
     if (!tokenToUse) {
         setUser(null);
         console.log("No token available, skipping profile fetch.");
         return;
     }

     apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokenToUse}`;
     console.log("Auth header set in fetchUserProfile.");

     try {
         console.log('Fetching user profile...');
         const response = await apiClient.get('/profile/me');
         setUser(response.data);
         console.log('User profile fetched:', response.data);
     } catch (error) {
         console.error("Failed to fetch user profile:", error.response?.data || error.message);
         if (error.response?.status === 401 || error.response?.status === 403) {
             toast.error("Session invalid or expired. Please log in again.");
             logout();
         } else {
             toast.error("Could not load user profile.");
              setUser(null);
         }
     }
   }, [authToken, logout]);

   useEffect(() => {
     setIsLoading(false);
     console.log("AuthProvider mounted. Initial state set (no auto-login).");
   }, []);

   const login = useCallback((token) => {
     localStorage.setItem('authToken', token);
     setAuthToken(token);
     apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
     console.log('Logged in, token set.');
     fetchUserProfile(token);
   }, [fetchUserProfile]);

   const value = {
     authToken,
     user,
     isLoading,
     login,
     logout,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
 };

 export const useAuth = () => {
   const context = useContext(AuthContext);
   if (context === undefined) {
     throw new Error('useAuth must be used within an AuthProvider');
   }
   return context;
 };