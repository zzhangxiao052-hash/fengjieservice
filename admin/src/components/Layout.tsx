import React, { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Building, 
  Bell, 
  FileText, 
  TrendingUp, 
  CreditCard, 
  Users, 
  Truck, 
  CheckCircle, 
  Factory, 
  Store, 
  Users2, 
  Settings 
} from 'lucide-react'

const Layout: React.FC = () => {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { name: '仪表盘', icon: LayoutDashboard, path: '/' },
    { name: '园区概况', icon: Building, path: '/park-overview' },
    { name: '公告管理', icon: Bell, path: '/announcements' },
    { name: '政策管理', icon: FileText, path: '/policies' },
    { name: '招商项目', icon: TrendingUp, path: '/investment-projects' },
    { name: '金融产品', icon: CreditCard, path: '/financial-products' },
    { name: '人才招聘', icon: Users, path: '/talent-recruitment' },
    { name: '物流企业', icon: Truck, path: '/logistics-management' },
    { name: '企业入驻', icon: CheckCircle, path: '/enterprise-approval' },
    { name: '产能共享', icon: Factory, path: '/capacity-sharing' },
    { name: '云商店铺', icon: Store, path: '/cloud-store-management' },
    { name: '生产协作', icon: Users2, path: '/production-collaboration' },
    { name: '系统设置', icon: Settings, path: '/system-settings' },
  ]

  return (
    <div className="admin-layout">
      <div className={`admin-sidebar ${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300`}>
        <div className="flex items-center justify-between mb-8">
          <h1 className={`admin-title ${!sidebarOpen && 'hidden'}`}>智慧园区管理系统</h1>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="admin-button admin-button-secondary p-2"
          >
            {sidebarOpen ? '<' : '>'}
          </button>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            )
          })}
        </nav>
      </div>
      
      <div className="admin-content">
        <div className="admin-header">
          <h2 className="text-2xl font-bold text-gray-800">
            {menuItems.find(item => item.path === location.pathname)?.name || '仪表盘'}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">管理员</span>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium">
              A
            </div>
          </div>
        </div>
        
        <Outlet />
      </div>
    </div>
  )
}

export default Layout