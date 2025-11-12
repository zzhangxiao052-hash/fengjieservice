import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ParkOverview from './pages/ParkOverview'
import Announcements from './pages/Announcements'
import Policies from './pages/Policies'
import InvestmentProjects from './pages/InvestmentProjects'
import FinancialProducts from './pages/FinancialProducts'
import TalentRecruitment from './pages/TalentRecruitment'
import LogisticsManagement from './pages/LogisticsManagement'
import EnterpriseApproval from './pages/EnterpriseApproval'
import CapacitySharing from './pages/CapacitySharing'
import CloudStoreManagement from './pages/CloudStoreManagement'
import ProductionCollaboration from './pages/ProductionCollaboration'
import SystemSettings from './pages/SystemSettings'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/park-overview" element={<ParkOverview />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/investment-projects" element={<InvestmentProjects />} />
          <Route path="/financial-products" element={<FinancialProducts />} />
          <Route path="/talent-recruitment" element={<TalentRecruitment />} />
          <Route path="/logistics-management" element={<LogisticsManagement />} />
          <Route path="/enterprise-approval" element={<EnterpriseApproval />} />
          <Route path="/capacity-sharing" element={<CapacitySharing />} />
          <Route path="/cloud-store-management" element={<CloudStoreManagement />} />
          <Route path="/production-collaboration" element={<ProductionCollaboration />} />
          <Route path="/system-settings" element={<SystemSettings />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App