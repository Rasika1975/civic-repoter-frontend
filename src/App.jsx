import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import CitizenDashboard from './pages/CitizenDashboard';
import WorkerDashboard from './pages/WorkerDashboard';
import ChampionDashboard from './pages/ChampionDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ReportForm from './pages/ReportForm';
import Leaderboard from './pages/Leaderboard';

function App() {
  // In a real app, this would come from authentication/user context
  const userRole = 'citizen'; // 'citizen', 'worker', 'champion', 'admin'
  const isLoggedIn = true; // This would be determined by auth state
  const showSidebar = isLoggedIn && window.location.pathname !== '/';

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <div className="flex flex-1">
          {showSidebar && <Sidebar userRole={userRole} />}
          
          <main className={`flex-1 ${showSidebar ? '' : 'w-full'}`}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<CitizenDashboard />} />
              <Route path="/worker-dashboard" element={<WorkerDashboard />} />
              <Route path="/champion-dashboard" element={<ChampionDashboard />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/report" element={<ReportForm />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              
              {/* Additional routes based on user roles */}
              <Route path="/my-reports" element={<CitizenDashboard />} />
              <Route path="/assigned-reports" element={<WorkerDashboard />} />
              <Route path="/verify-reports" element={<ChampionDashboard />} />
              <Route path="/manage-users" element={<AdminDashboard />} />
            </Routes>
          </main>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
