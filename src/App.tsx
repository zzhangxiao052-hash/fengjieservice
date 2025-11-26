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
import { FinanceCompanyDetail } from './pages/FinanceCompanyDetail';
import { FinanceProductDetail } from './pages/FinanceProductDetail';
import { EnterpriseDemandDetail } from './pages/EnterpriseDemandDetail';
import { InvestmentDetail } from './pages/InvestmentDetail';
import { LogisticsCompanyDetail } from './pages/LogisticsCompanyDetail';
import { LogisticsDemandDetail } from './pages/LogisticsDemandDetail';
import { FactoryDetail } from './pages/FactoryDetail';
import { CollaborationTaskDetail } from './pages/CollaborationTaskDetail';
import { CollaborationEnterpriseDetail } from './pages/CollaborationEnterpriseDetail';
import { TalentJobDetail } from './pages/TalentJobDetail';
import { TalentFairDetail } from './pages/TalentFairDetail';
import { ProcurementDetail } from './pages/ProcurementDetail';
import { ProductDetail } from './pages/ProductDetail';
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
        <Route path="/finance/company/:id" element={<FinanceCompanyDetail />} />
        <Route path="/finance/product/:id" element={<FinanceProductDetail />} />
        <Route path="/finance/demand/:id" element={<EnterpriseDemandDetail />} />
        <Route path="/investment/:id" element={<InvestmentDetail />} />
        <Route path="/logistics" element={<LogisticsPage />} />
        <Route path="/logistics/company/:id" element={<LogisticsCompanyDetail />} />
        <Route path="/logistics/demand/:id" element={<LogisticsDemandDetail />} />
        <Route path="/capacity" element={<CapacityPage />} />
        <Route path="/capacity/factory/:id" element={<FactoryDetail />} />
        <Route path="/talent" element={<TalentPage />} />
        <Route path="/talent/job/:id" element={<TalentJobDetail />} />
        <Route path="/talent/fair/:id" element={<TalentFairDetail />} />
        <Route path="/procurement" element={<ProcurementPage />} />
        <Route path="/procurement/:id" element={<ProcurementDetail />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/collaboration" element={<CollaborationPage />} />
        <Route path="/collaboration/task/:id" element={<CollaborationTaskDetail />} />
        <Route path="/collaboration/enterprise/:id" element={<CollaborationEnterpriseDetail />} />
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
