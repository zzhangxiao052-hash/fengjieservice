import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye, Trash2, Filter, ChevronDown, Calendar, MapPin, Building, Users, Package, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle, BarChart3, FileText, Download, Upload, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface CapacityResource {
  id: string;
  title: string;
  providerId: string;
  providerName: string;
  category: 'equipment' | 'workshop' | 'warehouse' | 'personnel' | 'technology';
  categoryName: string;
  description: string;
  specifications: string;
  location: string;
  availability: 'available' | 'occupied' | 'maintenance';
  capacity: string;
  unit: string;
  price: number;
  priceUnit: string;
  priceType: 'hour' | 'day' | 'month' | 'project' | 'unit';
  images: string[];
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  publishDate: string;
  expiryDate?: string;
  status: 'active' | 'inactive' | 'expired';
  views: number;
  inquiries: number;
  bookings: number;
  rating: number;
  reviews: number;
  tags: string[];
  featured: boolean;
  verified: boolean;
}

interface BookingRecord {
  id: string;
  resourceId: string;
  resourceTitle: string;
  providerId: string;
  providerName: string;
  renterId: string;
  renterName: string;
  renterCompany: string;
  startDate: string;
  endDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  bookingDate: string;
  notes?: string;
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  reviewSubmitted: boolean;
  reviewRating?: number;
  reviewComment?: string;
}

const CapacitySharing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showBookingDetailModal, setShowBookingDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [viewingResource, setViewingResource] = useState<CapacityResource | null>(null);
  const [viewingBooking, setViewingBooking] = useState<BookingRecord | null>(null);
  const [editingResource, setEditingResource] = useState<CapacityResource | null>(null);

  // 模拟产能资源数据
  const [resources, setResources] = useState<CapacityResource[]>([
    {
      id: '1',
      title: '高精度CNC加工中心',
      providerId: 'company1',
      providerName: '奉节县精密制造有限公司',
      category: 'equipment',
      categoryName: '设备共享',
      description: '五轴联动高精度CNC加工中心，适用于复杂零件加工，精度可达0.005mm。',
      specifications: '型号: DMG MORI DMU 50, 工作范围: 500×450×400mm, 主轴转速: 12000rpm',
      location: '重庆市奉节县康乐镇工业园区A区3号楼',
      availability: 'available',
      capacity: '160',
      unit: '小时/月',
      price: 280,
      priceUnit: '小时',
      priceType: 'hour',
      images: ['/images/cnc_machine_1.jpg', '/images/cnc_machine_2.jpg'],
      contactPerson: '张工程师',
      contactPhone: '138****5678',
      contactEmail: 'zhang@precision.com',
      publishDate: '2023-10-15',
      expiryDate: '2024-12-31',
      status: 'active',
      views: 156,
      inquiries: 23,
      bookings: 8,
      rating: 4.8,
      reviews: 12,
      tags: ['CNC加工', '精密制造', '五轴联动'],
      featured: true,
      verified: true
    },
    {
      id: '2',
      title: '恒温洁净车间',
      providerId: 'company2',
      providerName: '三峡电子科技有限公司',
      category: 'workshop',
      categoryName: '车间共享',
      description: '1000平方米恒温恒湿洁净车间，万级洁净度，适用于电子产品组装和测试。',
      specifications: '面积: 1000m², 洁净度: 万级, 温度控制: 22±2°C, 湿度控制: 50±5%RH',
      location: '重庆市奉节县永安街道科技园区B区5号楼',
      availability: 'available',
      capacity: '720',
      unit: '小时/月',
      price: 15000,
      priceUnit: '月',
      priceType: 'month',
      images: ['/images/clean_room_1.jpg', '/images/clean_room_2.jpg'],
      contactPerson: '李经理',
      contactPhone: '139****1234',
      contactEmail: 'li@electronics.com',
      publishDate: '2023-09-20',
      expiryDate: '2024-10-31',
      status: 'active',
      views: 98,
      inquiries: 15,
      bookings: 5,
      rating: 4.6,
      reviews: 8,
      tags: ['洁净车间', '恒温恒湿', '电子产品'],
      featured: false,
      verified: true
    },
    {
      id: '3',
      title: '智能仓储系统',
      providerId: 'company3',
      providerName: '渝东物流服务有限公司',
      category: 'warehouse',
      categoryName: '仓储共享',
      description: '自动化立体仓储系统，5000立方米存储空间，配备智能分拣和物流管理系统。',
      specifications: '存储空间: 5000m³, 温度控制: 常温, 智能分拣: 是, 管理系统: WMS',
      location: '重庆市奉节县鱼复街道物流园区C区2号楼',
      availability: 'occupied',
      capacity: '2000',
      unit: '立方米/月',
      price: 25,
      priceUnit: '立方米/月',
      priceType: 'month',
      images: ['/images/warehouse_1.jpg', '/images/warehouse_2.jpg'],
      contactPerson: '王主管',
      contactPhone: '137****9876',
      contactEmail: 'wang@logistics.com',
      publishDate: '2023-08-10',
      expiryDate: '2024-09-30',
      status: 'active',
      views: 132,
      inquiries: 18,
      bookings: 12,
      rating: 4.7,
      reviews: 10,
      tags: ['智能仓储', '立体仓库', 'WMS系统'],
      featured: true,
      verified: true
    },
    {
      id: '4',
      title: '高级机械工程师团队',
      providerId: 'company4',
      providerName: '奉节县智能制造研究院',
      category: 'personnel',
      categoryName: '人员共享',
      description: '由5名高级机械工程师组成的专业团队，提供产品设计和工艺优化服务。',
      specifications: '团队规模: 5人, 专业领域: 机械设计、工艺优化、自动化, 工作经验: 平均8年',
      location: '重庆市奉节县永安街道科技园区D区1号楼',
      availability: 'available',
      capacity: '160',
      unit: '小时/月',
      price: 350,
      priceUnit: '小时',
      priceType: 'hour',
      images: ['/images/engineer_team_1.jpg', '/images/engineer_team_2.jpg'],
      contactPerson: '陈院长',
      contactPhone: '136****5432',
      contactEmail: 'chen@research.com',
      publishDate: '2023-11-05',
      expiryDate: '2024-12-31',
      status: 'active',
      views: 87,
      inquiries: 12,
      bookings: 6,
      rating: 4.9,
      reviews: 7,
      tags: ['机械设计', '工艺优化', '工程师团队'],
      featured: false,
      verified: true
    },
    {
      id: '5',
      title: '3D打印快速成型技术',
      providerId: 'company5',
      providerName: '三峡创新科技有限公司',
      category: 'technology',
      categoryName: '技术共享',
      description: '工业级3D打印服务，支持金属和塑料材料，提供快速原型制作和小批量生产。',
      specifications: '打印技术: SLS/FDM, 材料范围: 金属/塑料, 最大尺寸: 400×400×400mm',
      location: '重庆市奉节县康乐镇工业园区E区3号楼',
      availability: 'maintenance',
      capacity: '240',
      unit: '小时/月',
      price: 120,
      priceUnit: '小时',
      priceType: 'hour',
      images: ['/images/3d_print_1.jpg', '/images/3d_print_2.jpg'],
      contactPerson: '赵技术总监',
      contactPhone: '135****6789',
      contactEmail: 'zhao@innovation.com',
      publishDate: '2023-07-15',
      expiryDate: '2024-08-31',
      status: 'active',
      views: 203,
      inquiries: 32,
      bookings: 15,
      rating: 4.5,
      reviews: 14,
      tags: ['3D打印', '快速成型', '原型制作'],
      featured: true,
      verified: true
    }
  ]);

  // 模拟预约记录数据
  const [bookings, setBookings] = useState<BookingRecord[]>([
    {
      id: '1',
      resourceId: '1',
      resourceTitle: '高精度CNC加工中心',
      providerId: 'company1',
      providerName: '奉节县精密制造有限公司',
      renterId: 'company6',
      renterName: '刘经理',
      renterCompany: '创新零部件制造厂',
      startDate: '2023-12-01',
      endDate: '2023-12-05',
      quantity: 40,
      unitPrice: 280,
      totalPrice: 11200,
      status: 'completed',
      bookingDate: '2023-11-20',
      notes: '需要加工一批精密零件，材料为铝合金。',
      paymentStatus: 'paid',
      reviewSubmitted: true,
      reviewRating: 5,
      reviewComment: '设备精度很高，服务态度好，下次还会合作。'
    },
    {
      id: '2',
      resourceId: '2',
      resourceTitle: '恒温洁净车间',
      providerId: 'company2',
      providerName: '三峡电子科技有限公司',
      renterId: 'company7',
      renterName: '孙厂长',
      renterCompany: '精密电子组装厂',
      startDate: '2023-12-10',
      endDate: '2023-12-20',
      quantity: 10,
      unitPrice: 15000,
      totalPrice: 15000,
      status: 'confirmed',
      bookingDate: '2023-11-25',
      notes: '用于组装一批高精度传感器产品。',
      paymentStatus: 'partial',
      reviewSubmitted: false
    },
    {
      id: '3',
      resourceId: '3',
      resourceTitle: '智能仓储系统',
      providerId: 'company3',
      providerName: '渝东物流服务有限公司',
      renterId: 'company8',
      renterName: '周主管',
      renterCompany: '电商物流中心',
      startDate: '2023-11-15',
      endDate: '2023-12-15',
      quantity: 500,
      unitPrice: 25,
      totalPrice: 12500,
      status: 'in_progress',
      bookingDate: '2023-11-10',
      notes: '存储季节性商品，需要温湿度监控。',
      paymentStatus: 'paid',
      reviewSubmitted: false
    },
    {
      id: '4',
      resourceId: '4',
      resourceTitle: '高级机械工程师团队',
      providerId: 'company4',
      providerName: '奉节县智能制造研究院',
      renterId: 'company9',
      renterName: '吴总',
      renterCompany: '新能源设备制造公司',
      startDate: '2023-12-05',
      endDate: '2023-12-15',
      quantity: 80,
      unitPrice: 350,
      totalPrice: 28000,
      status: 'pending',
      bookingDate: '2023-11-28',
      notes: '需要优化新能源汽车零部件的生产工艺。',
      paymentStatus: 'unpaid',
      reviewSubmitted: false
    },
    {
      id: '5',
      resourceId: '5',
      resourceTitle: '3D打印快速成型技术',
      providerId: 'company5',
      providerName: '三峡创新科技有限公司',
      renterId: 'company10',
      renterName: '郑经理',
      renterCompany: '医疗器械设计公司',
      startDate: '2023-11-01',
      endDate: '2023-11-03',
      quantity: 24,
      unitPrice: 120,
      totalPrice: 2880,
      status: 'cancelled',
      bookingDate: '2023-10-25',
      notes: '项目取消，不再需要3D打印服务。',
      paymentStatus: 'unpaid',
      reviewSubmitted: false
    }
  ]);

  // 资源类别列表
  const categories = [
    { value: 'all', label: '全部' },
    { value: 'equipment', label: '设备共享' },
    { value: 'workshop', label: '车间共享' },
    { value: 'warehouse', label: '仓储共享' },
    { value: 'personnel', label: '人员共享' },
    { value: 'technology', label: '技术共享' }
  ];

  // 资源状态列表
  const statuses = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '活跃' },
    { value: 'inactive', label: '非活跃' },
    { value: 'expired', label: '已过期' }
  ];

  // 预约状态列表
  const bookingStatuses = [
    { value: 'all', label: '全部' },
    { value: 'pending', label: '待确认' },
    { value: 'confirmed', label: '已确认' },
    { value: 'in_progress', label: '进行中' },
    { value: 'completed', label: '已完成' },
    { value: 'cancelled', label: '已取消' }
  ];

  // 过滤资源列表
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || resource.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || resource.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // 过滤预约记录列表
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.resourceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.renterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.renterCompany.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // 查看资源详情
  const handleViewResource = (resource: CapacityResource) => {
    setViewingResource(resource);
    setShowDetailModal(true);
  };

  // 查看预约详情
  const handleViewBooking = (booking: BookingRecord) => {
    setViewingBooking(booking);
    setShowBookingDetailModal(true);
  };

  // 编辑资源
  const handleEditResource = (resource: CapacityResource) => {
    setEditingResource(resource);
    setShowEditModal(true);
  };

  // 保存编辑的资源
  const handleSaveResource = () => {
    if (!editingResource) return;

    const updatedResources = resources.map(resource => {
      if (resource.id === editingResource.id) {
        return editingResource;
      }
      return resource;
    });

    setResources(updatedResources);
    setShowEditModal(false);
    setEditingResource(null);
  };

  // 切换资源状态
  const handleToggleResourceStatus = (resourceId: string) => {
    const updatedResources = resources.map(resource => {
      if (resource.id === resourceId) {
        return {
          ...resource,
          status: resource.status === 'active' ? 'inactive' : 'active'
        };
      }
      return resource;
    });

    setResources(updatedResources);
  };

  // 切换资源推荐状态
  const handleToggleResourceFeatured = (resourceId: string) => {
    const updatedResources = resources.map(resource => {
      if (resource.id === resourceId) {
        return {
          ...resource,
          featured: !resource.featured
        };
      }
      return resource;
    });

    setResources(updatedResources);
  };

  // 获取可用性标签样式
  const getAvailabilityBadgeClass = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'occupied':
        return 'bg-yellow-100 text-yellow-800';
      case 'maintenance':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取可用性文本
  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available':
        return '可用';
      case 'occupied':
        return '已占用';
      case 'maintenance':
        return '维护中';
      default:
        return availability;
    }
  };

  // 获取状态标签样式
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '活跃';
      case 'inactive':
        return '非活跃';
      case 'expired':
        return '已过期';
      default:
        return status;
    }
  };

  // 获取预约状态标签样式
  const getBookingStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-purple-100 text-purple-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取预约状态文本
  const getBookingStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待确认';
      case 'confirmed':
        return '已确认';
      case 'in_progress':
        return '进行中';
      case 'completed':
        return '已完成';
      case 'cancelled':
        return '已取消';
      default:
        return status;
    }
  };

  // 获取支付状态标签样式
  const getPaymentStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'unpaid':
        return 'bg-red-100 text-red-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      case 'paid':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取支付状态文本
  const getPaymentStatusText = (status: string) => {
    switch (status) {
      case 'unpaid':
        return '未支付';
      case 'partial':
        return '部分支付';
      case 'paid':
        return '已支付';
      default:
        return status;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">产能共享管理</h1>
        <Button onClick={() => {}} className="flex items-center gap-2">
          <Plus size={18} />
          添加资源
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总资源数</p>
                <p className="text-2xl font-bold text-gray-900">{resources.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">可用资源</p>
                <p className="text-2xl font-bold text-gray-900">{resources.filter(r => r.availability === 'available').length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总预约数</p>
                <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总交易额</p>
                <p className="text-2xl font-bold text-gray-900">
                  ¥{bookings.reduce((sum, booking) => sum + booking.totalPrice, 0).toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 选项卡 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'resources'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('resources')}
        >
          产能资源
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'bookings'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('bookings')}
        >
          预约记录
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={activeTab === 'resources' ? "搜索资源标题、提供商或描述..." : "搜索资源、提供商或租用方..."}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
          >
            <Filter size={18} />
            筛选
            <ChevronDown size={16} />
          </button>
          {showFilterDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
              <div className="p-4">
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {activeTab === 'resources' ? '资源类别' : '预约状态'}
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    {(activeTab === 'resources' ? statuses : bookingStatuses).map(status => (
                      <option key={status.value} value={status.value}>{status.label}</option>
                    ))}
                  </select>
                </div>
                {activeTab === 'resources' && (
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">资源类别</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      {categories.map(category => (
                        <option key={category.value} value={category.value}>{category.label}</option>
                      ))}
                    </select>
                  </div>
                )}
                <button
                  className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => setShowFilterDropdown(false)}
                >
                  应用筛选
                </button>
              </div>
            </div>
          )}
        </div>
        <Button onClick={() => {}} className="flex items-center gap-2">
          <Download size={18} />
          导出数据
        </Button>
      </div>

      {/* 资源列表 */}
      {activeTab === 'resources' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    资源信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    类别
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    提供方
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    价格
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    可用性
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    状态
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredResources.length > 0 ? (
                  filteredResources.map((resource) => (
                    <tr key={resource.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            {resource.category === 'equipment' && <Package className="h-6 w-6 text-blue-600" />}
                            {resource.category === 'workshop' && <Building className="h-6 w-6 text-blue-600" />}
                            {resource.category === 'warehouse' && <Package className="h-6 w-6 text-blue-600" />}
                            {resource.category === 'personnel' && <Users className="h-6 w-6 text-blue-600" />}
                            {resource.category === 'technology' && <BarChart3 className="h-6 w-6 text-blue-600" />}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 flex items-center">
                              {resource.title}
                              {resource.featured && <Star className="h-4 w-4 text-yellow-500 ml-1" />}
                              {resource.verified && <CheckCircle className="h-4 w-4 text-green-500 ml-1" />}
                            </div>
                            <div className="text-sm text-gray-500">{resource.location}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{resource.categoryName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{resource.providerName}</div>
                        <div className="text-sm text-gray-500">{resource.contactPerson}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">¥{resource.price}/{resource.priceUnit}</div>
                        <div className="text-sm text-gray-500">{resource.capacity} {resource.unit}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getAvailabilityBadgeClass(resource.availability)}`}>
                          {getAvailabilityText(resource.availability)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(resource.status)}`}>
                          {getStatusText(resource.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => handleViewResource(resource)}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-blue-600 hover:text-blue-900 mr-3"
                          onClick={() => handleEditResource(resource)}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className={`${
                            resource.status === 'active' ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'
                          } mr-3`}
                          onClick={() => handleToggleResourceStatus(resource.id)}
                        >
                          {resource.status === 'active' ? <XCircle size={16} /> : <CheckCircle size={16} />}
                        </button>
                        <button
                          className={`${resource.featured ? 'text-yellow-600' : 'text-gray-400'} hover:text-yellow-600`}
                          onClick={() => handleToggleResourceFeatured(resource.id)}
                        >
                          <Star size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的资源
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 预约记录列表 */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    资源信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    提供方/租用方
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    预约时间
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    数量/价格
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    预约状态
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    支付状态
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{booking.resourceTitle}</div>
                        <div className="text-sm text-gray-500">ID: {booking.resourceId}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{booking.providerName}</div>
                        <div className="text-sm text-gray-500">{booking.renterName} / {booking.renterCompany}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{booking.startDate} 至 {booking.endDate}</div>
                        <div className="text-sm text-gray-500">预约: {booking.bookingDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{booking.quantity} 单位</div>
                        <div className="text-sm text-gray-900">¥{booking.totalPrice.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getBookingStatusBadgeClass(booking.status)}`}>
                          {getBookingStatusText(booking.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusBadgeClass(booking.paymentStatus)}`}>
                          {getPaymentStatusText(booking.paymentStatus)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900"
                          onClick={() => handleViewBooking(booking)}
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的预约记录
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 资源详情模态框 */}
      {showDetailModal && viewingResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">产能资源详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowDetailModal(false)}
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-6">
              {/* 基本信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">基本信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">资源标题</p>
                    <p className="font-medium flex items-center">
                      {viewingResource.title}
                      {viewingResource.featured && <Star className="h-4 w-4 text-yellow-500 ml-2" />}
                      {viewingResource.verified && <CheckCircle className="h-4 w-4 text-green-500 ml-2" />}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">资源类别</p>
                    <p className="font-medium">{viewingResource.categoryName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">提供方</p>
                    <p className="font-medium">{viewingResource.providerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系人</p>
                    <p className="font-medium">{viewingResource.contactPerson}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium">{viewingResource.contactPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">邮箱</p>
                    <p className="font-medium">{viewingResource.contactEmail}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">位置</p>
                    <p className="font-medium flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {viewingResource.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* 资源描述 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">资源描述</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingResource.description}
                </p>
              </div>

              {/* 规格参数 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">规格参数</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingResource.specifications}
                </p>
              </div>

              {/* 容量和价格 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">容量和价格</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">可用容量</p>
                    <p className="font-medium">{viewingResource.capacity} {viewingResource.unit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">价格</p>
                    <p className="font-medium">¥{viewingResource.price}/{viewingResource.priceUnit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">可用性</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getAvailabilityBadgeClass(viewingResource.availability)}`}>
                      {getAvailabilityText(viewingResource.availability)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(viewingResource.status)}`}>
                      {getStatusText(viewingResource.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 时间信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">时间信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">发布日期</p>
                    <p className="font-medium">{viewingResource.publishDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">到期日期</p>
                    <p className="font-medium">{viewingResource.expiryDate || '无限制'}</p>
                  </div>
                </div>
              </div>

              {/* 统计数据 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">统计数据</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">浏览量</p>
                    <p className="font-medium">{viewingResource.views}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">咨询量</p>
                    <p className="font-medium">{viewingResource.inquiries}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">预约量</p>
                    <p className="font-medium">{viewingResource.bookings}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">评分</p>
                    <p className="font-medium flex items-center">
                      {viewingResource.rating} <Star className="h-4 w-4 text-yellow-500 ml-1" />
                      <span className="text-sm text-gray-500 ml-1">({viewingResource.reviews}条评价)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 标签 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingResource.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowDetailModal(false)}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    setShowDetailModal(false);
                    handleEditResource(viewingResource);
                  }}
                >
                  编辑
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 预约详情模态框 */}
      {showBookingDetailModal && viewingBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">预约详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowBookingDetailModal(false)}
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-6">
              {/* 基本信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">基本信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">资源标题</p>
                    <p className="font-medium">{viewingBooking.resourceTitle}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">资源ID</p>
                    <p className="font-medium">{viewingBooking.resourceId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">提供方</p>
                    <p className="font-medium">{viewingBooking.providerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">租用方</p>
                    <p className="font-medium">{viewingBooking.renterName}</p>
                    <p className="text-sm text-gray-500">{viewingBooking.renterCompany}</p>
                  </div>
                </div>
              </div>

              {/* 预约时间 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">预约时间</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">开始日期</p>
                    <p className="font-medium">{viewingBooking.startDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">结束日期</p>
                    <p className="font-medium">{viewingBooking.endDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">预约日期</p>
                    <p className="font-medium">{viewingBooking.bookingDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">预约状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getBookingStatusBadgeClass(viewingBooking.status)}`}>
                      {getBookingStatusText(viewingBooking.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 数量和价格 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">数量和价格</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">数量</p>
                    <p className="font-medium">{viewingBooking.quantity} 单位</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">单价</p>
                    <p className="font-medium">¥{viewingBooking.unitPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">总价</p>
                    <p className="font-medium">¥{viewingBooking.totalPrice.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* 支付状态 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">支付状态</h3>
                <div>
                  <p className="text-sm text-gray-600">支付状态</p>
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusBadgeClass(viewingBooking.paymentStatus)}`}>
                    {getPaymentStatusText(viewingBooking.paymentStatus)}
                  </span>
                </div>
              </div>

              {/* 备注 */}
              {viewingBooking.notes && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">备注</h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                    {viewingBooking.notes}
                  </p>
                </div>
              )}

              {/* 评价 */}
              {viewingBooking.reviewSubmitted && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">评价</h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <div className="flex items-center mb-2">
                      <p className="text-sm text-gray-600 mr-2">评分:</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < (viewingBooking.reviewRating || 0) ? 'text-yellow-500' : 'text-gray-300'}
                            fill={i < (viewingBooking.reviewRating || 0) ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                    </div>
                    {viewingBooking.reviewComment && (
                      <p className="text-gray-700">{viewingBooking.reviewComment}</p>
                    )}
                  </div>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowBookingDetailModal(false)}
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 编辑资源模态框 */}
      {showEditModal && editingResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">编辑产能资源</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowEditModal(false)}
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">资源标题</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.title}
                  onChange={(e) => setEditingResource({...editingResource, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">资源描述</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.description}
                  onChange={(e) => setEditingResource({...editingResource, description: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">规格参数</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.specifications}
                  onChange={(e) => setEditingResource({...editingResource, specifications: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">可用容量</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.capacity}
                    onChange={(e) => setEditingResource({...editingResource, capacity: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">容量单位</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.unit}
                    onChange={(e) => setEditingResource({...editingResource, unit: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">价格</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.price}
                    onChange={(e) => setEditingResource({...editingResource, price: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">价格单位</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.priceUnit}
                    onChange={(e) => setEditingResource({...editingResource, priceUnit: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.contactPerson}
                    onChange={(e) => setEditingResource({...editingResource, contactPerson: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.contactPhone}
                    onChange={(e) => setEditingResource({...editingResource, contactPhone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.contactEmail}
                  onChange={(e) => setEditingResource({...editingResource, contactEmail: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">位置</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.location}
                  onChange={(e) => setEditingResource({...editingResource, location: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">可用性</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.availability}
                    onChange={(e) => setEditingResource({...editingResource, availability: e.target.value as 'available' | 'occupied' | 'maintenance'})}
                  >
                    <option value="available">可用</option>
                    <option value="occupied">已占用</option>
                    <option value="maintenance">维护中</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">状态</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingResource.status}
                    onChange={(e) => setEditingResource({...editingResource, status: e.target.value as 'active' | 'inactive' | 'expired'})}
                  >
                    <option value="active">活跃</option>
                    <option value="inactive">非活跃</option>
                    <option value="expired">已过期</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">到期日期</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editingResource.expiryDate || ''}
                  onChange={(e) => setEditingResource({...editingResource, expiryDate: e.target.value})}
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowEditModal(false)}
                >
                  取消
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={handleSaveResource}
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CapacitySharing;