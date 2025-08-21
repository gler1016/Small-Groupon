import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import LocationModal from './pages/LocationModal';
import DealListing from './pages/DealListing';
import SearchResults from './pages/SearchResults';
import DealDetail from './pages/DealDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import VendorDashboard from './pages/VendorDashboard';
import AdminPanel from './pages/AdminPanel';
import Reviews from './pages/Reviews';
import Help from './pages/Help';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/location" element={<LocationModal />} />
                <Route path="/deals" element={<DealListing />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/deal/:id" element={<DealDetail />} />
                <Route path="/deal/:id/reviews" element={<Reviews />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/vendor" element={<VendorDashboard />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/help" element={<Help />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
};

export default App;