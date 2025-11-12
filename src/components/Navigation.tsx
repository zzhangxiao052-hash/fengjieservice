import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, UserCircle } from 'lucide-react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { UserCenterDialog } from './UserCenterDialog';
import { AccountManagementDialog } from './AccountManagementDialog';

export function Navigation() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Here you would typically clear user session/token
    navigate('/login');
  };

  const enterpriseSubPages = [
    { name: '采购寻源', path: '/procurement' },
    { name: '产能共享', path: '/capacity' },
    { name: '产品供应', path: '/product' },
    { name: '生产协作', path: '/collaboration' },
    { name: '云商店铺', path: '/cloud-store' },
    { name: '企业入驻申请', path: '/enterprise-application' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isEnterpriseActive = () => enterpriseSubPages.some(page => location.pathname === page.path);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-blue-600"
            >
              <span className="text-xl">奉节智慧园区服务平台</span>
            </motion.div>
          </Link>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/finance">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer transition-colors ${
                  isActive('/finance') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                金融信息
              </motion.div>
            </Link>

            <Link to="/logistics">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer transition-colors ${
                  isActive('/logistics') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                物流信息
              </motion.div>
            </Link>

            <Link to="/talent">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer transition-colors ${
                  isActive('/talent') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                人才信息
              </motion.div>
            </Link>

            {/* Enterprise Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`cursor-pointer flex items-center space-x-1 transition-colors ${
                  isEnterpriseActive() ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <span>企业协同</span>
                <motion.div
                  animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </motion.div>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2"
                  >
                    {enterpriseSubPages.map((page) => (
                      <Link key={page.path} to={page.path}>
                        <motion.div
                          whileHover={{ backgroundColor: '#EFF6FF', x: 4 }}
                          className={`px-4 py-2 cursor-pointer transition-colors ${
                            isActive(page.path) ? 'text-blue-600' : 'text-gray-700'
                          }`}
                        >
                          {page.name}
                        </motion.div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-9 w-9 rounded-full"
              >
                <UserCircle className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel>我的账户</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <UserCenterDialog />
              <AccountManagementDialog />
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                退出登录
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.nav>
  );
}
