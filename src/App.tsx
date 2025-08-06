import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import Header from './components/Header';
import Home from './pages/Home';
import Startups from './pages/Startups';
import Portfolio from './pages/Portfolio';
import Dashboard from './pages/Dashboard';
import StartupDetail from './pages/StartupDetail';
import Onboarding from './pages/Onboarding';

function App() {
  return (
    <UserProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/startups" element={<Startups />} />
            <Route path="/startups/:id" element={<StartupDetail />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </UserProvider>
  );
}

export default App;