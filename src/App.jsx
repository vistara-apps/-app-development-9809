import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { DataProvider } from './contexts/DataContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import StartupsPage from './pages/StartupsPage';
import PortfolioPage from './pages/PortfolioPage';
import OnboardingPage from './pages/OnboardingPage';
import StartupDetailPage from './pages/StartupDetailPage';

function App() {
  return (
    <UserProvider>
      <DataProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/startups" element={<StartupsPage />} />
              <Route path="/startups/:id" element={<StartupDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </UserProvider>
  );
}

export default App;