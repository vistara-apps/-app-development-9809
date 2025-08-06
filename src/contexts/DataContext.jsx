import React, { createContext, useContext, useState, useEffect } from 'react';
import { generateMockData } from '../utils/mockData';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [startups, setStartups] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize with mock data
    const mockData = generateMockData();
    setStartups(mockData.startups);
    setInvestments(mockData.investments);
    setIsLoading(false);
  }, []);

  const addInvestment = (investment) => {
    const newInvestment = {
      ...investment,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'active'
    };
    setInvestments(prev => [...prev, newInvestment]);
  };

  const updateInvestment = (id, updates) => {
    setInvestments(prev => 
      prev.map(inv => inv.id === id ? { ...inv, ...updates } : inv)
    );
  };

  const getStartupById = (id) => {
    return startups.find(startup => startup.id === id);
  };

  const getUserInvestments = (userId) => {
    return investments.filter(inv => inv.userId === userId);
  };

  return (
    <DataContext.Provider value={{
      startups,
      investments,
      isLoading,
      addInvestment,
      updateInvestment,
      getStartupById,
      getUserInvestments
    }}>
      {children}
    </DataContext.Provider>
  );
};