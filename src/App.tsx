import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { ChatBot } from './components/ChatBot';
import { HomePage } from './pages/HomePage';
import { FinancePage } from './pages/FinancePage';
import { LogisticsPage } from './pages/LogisticsPage';
import { TalentPage } from './pages/TalentPage';
import { ProcurementPage } from './pages/ProcurementPage';
import { CapacityPage } from './pages/CapacityPage';
import { ProductPage } from './pages/ProductPage';
import { CollaborationPage } from './pages/CollaborationPage';
import { CloudStorePage } from './pages/CloudStorePage';
import { EnterpriseApplicationPage } from './pages/EnterpriseApplicationPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const location = useLocation();
  const hideNavAndChat = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-gray-50">
      {!hideNavAndChat && <Navigation />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/preview_page.html" element={<Navigate to="/" replace />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/logistics" element={<LogisticsPage />} />
        <Route path="/talent" element={<TalentPage />} />
        <Route path="/procurement" element={<ProcurementPage />} />
        <Route path="/capacity" element={<CapacityPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/collaboration" element={<CollaborationPage />} />
        <Route path="/cloud-store" element={<CloudStorePage />} />
        <Route path="/enterprise-application" element={<EnterpriseApplicationPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!hideNavAndChat && <ChatBot />}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
