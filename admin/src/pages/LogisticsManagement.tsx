import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye, Trash2, Truck, MapPin, Phone, Mail, Calendar, Filter, ChevronDown, X, Star, Package, Navigation, Users, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface LogisticsCompany {
  id: string;
  name: string;
  type: string; // 快递, 货运, 仓储, 第三方物流
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  website?: string;
  services: string[]; // 提供的服务
  coverage: string[]; // 覆盖区域
  vehicles: number; // 车辆数量
  warehouse: string; // 仓储面积
  employees: number; // 员工数量
  establishedYear: number;
  businessLicense: string;
  description: string;
  rating: number; // 评分 1-5
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  registrationDate: string;
  lastUpdated: string;
  logo?: string;
  certifications: string[]; // 资质认证
  isVerified: boolean; // 是否已认证
  isRecommended: boolean; // 是否推荐
}

interface ServiceRecord {
  id: string;
  companyId: string;
  companyName: string;
  serviceType: string;
  clientName: string;
  clientContact: string;
  origin: string;
  destination: string;
  cargo: string;
  weight: string;
  volume: string;
  value: string;
  date: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'cancelled';
  cost: string;
  notes?: string;
}

const LogisticsManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'companies' | 'services'>('companies');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState<LogisticsCompany | null>(null);
  const [viewingCompany, setViewingCompany] = useState<LogisticsCompany | null>(null);
  const [editingService, setEditingService] = useState<ServiceRecord | null>(null);

  // 模拟物流公司数据
  const [companies, setCompanies] = useState<LogisticsCompany[]>([
    {
      id: '1',
      name: '奉节县快捷物流有限公司',
      type: '快递',
      contactPerson: '张经理',
      phone: '138****5678',
      email: 'contact@kuaijielogistics.com',
      address: '重庆市奉节县永安街道物流园区88号',
      website: 'www.kuaijielogistics.com',
      services: ['快递配送', '同城配送', '冷链物流', '大件运输'],
      coverage: ['奉节县全县', '重庆市主城区', '周边区县'],
      vehicles: 45,
      warehouse: '5000平方米',
      employees: 120,
      establishedYear: 2015,
      businessLicense: '91500226MA5Y8XXXXX',
      description: '奉节县本地领先的物流服务提供商，提供全方位的物流解决方案。',
      rating: 4.5,
      status: 'active',
      registrationDate: '2023-01-15',
      lastUpdated: '2023-11-20',
      certifications: ['道路运输经营许可证', '快递业务经营许可证'],
      isVerified: true,
      isRecommended: true
    },
    {
      id: '2',
      name: '三峡货运物流公司',
      type: '货运',
      contactPerson: '李总',
      phone: '139****1234',
      email: 'info@sanxiafreight.com',
      address: '重庆市奉节县朱衣镇工业园区12号',
      services: ['整车运输', '零担运输', '大宗货物运输', '危险品运输'],
      coverage: ['全国主要城市', '长江沿线港口'],
      vehicles: 120,
      warehouse: '20000平方米',
      employees: 280,
      establishedYear: 2010,
      businessLicense: '91500226MA5Y7XXXXX',
      description: '专业从事货物运输服务，拥有完善的运输网络和丰富的运输经验。',
      rating: 4.2,
      status: 'active',
      registrationDate: '2023-02-20',
      lastUpdated: '2023-11-18',
      certifications: ['道路运输经营许可证', '危险品运输许可证'],
      isVerified: true,
      isRecommended: false
    },
    {
      id: '3',
      name: '渝东仓储服务有限公司',
      type: '仓储',
      contactPerson: '王主任',
      phone: '137****9876',
      email: 'service@yudongstorage.com',
      address: '重庆市奉节县鱼复街道仓储园区5号',
      services: ['仓储服务', '货物保管', '分拣包装', '配送服务'],
      coverage: ['奉节县', '万州区', '云阳县', '巫山县'],
      vehicles: 20,
      warehouse: '35000平方米',
      employees: 65,
      establishedYear: 2018,
      businessLicense: '91500226MA5Y9XXXXX',
      description: '提供现代化仓储服务，配备先进的仓储设备和信息管理系统。',
      rating: 4.0,
      status: 'pending',
      registrationDate: '2023-10-05',
      lastUpdated: '2023-11-15',
      certifications: ['仓储服务经营许可证'],
      isVerified: false,
      isRecommended: false
    }
  ]);

  // 模拟服务记录数据
  const [serviceRecords, setServiceRecords] = useState<ServiceRecord[]>([
    {
      id: '1',
      companyId: '1',
      companyName: '奉节县快捷物流有限公司',
      serviceType: '快递配送',
      clientName: '智慧科技有限公司',
      clientContact: '陈经理 138****1111',
      origin: '重庆市奉节县永安街道科技园区',
      destination: '重庆市渝北区光电园',
      cargo: '电子元器件',
      weight: '50kg',
      volume: '0.5立方米',
      value: '50,000元',
      date: '2023-11-20',
      status: 'delivered',
      cost: '280元',
      notes: '货物完好送达，客户满意'
    },
    {
      id: '2',
      companyId: '2',
      companyName: '三峡货运物流公司',
      serviceType: '整车运输',
      clientName: '奉节县农产品加工厂',
      clientContact: '赵厂长 139****2222',
      origin: '重庆市奉节县康乐镇',
      destination: '四川省成都市双流区',
      cargo: '农产品',
      weight: '15吨',
      volume: '25立方米',
      value: '120,000元',
      date: '2023-11-18',
      status: 'in_transit',
      cost: '3,500元',
      notes: '预计明日送达'
    },
    {
      id: '3',
      companyId: '3',
      companyName: '渝东仓储服务有限公司',
      serviceType: '仓储服务',
      clientName: '奉节县商贸有限公司',
      clientContact: '钱总 137****3333',
      origin: '重庆市奉节县鱼复街道',
      destination: '渝东仓储服务有限公司仓库',
      cargo: '日用百货',
      weight: '5吨',
      volume: '10立方米',
      value: '80,000元',
      date: '2023-11-15',
      status: 'pending',
      cost: '1,200元/月',
      notes: '长期仓储合同'
    }
  ]);

  // 过滤物流公司列表
  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || company.status === filterStatus;
    const matchesType = filterType === 'all' || company.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // 过滤服务记录列表
  const filteredServices = serviceRecords.filter(service => {
    const matchesSearch = service.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.serviceType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || service.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // 删除物流公司
  const handleDeleteCompany = (id: string) => {
    if (confirm('确定要删除这个物流公司吗？')) {
      setCompanies(companies.filter(company => company.id !== id));
    }
  };

  // 切换物流公司状态
  const handleToggleCompanyStatus = (id: string, status: LogisticsCompany['status']) => {
    setCompanies(companies.map(company => 
      company.id === id ? { ...company, status } : company
    ));
  };

  // 切换推荐状态
  const handleToggleRecommend = (id: string) => {
    setCompanies(companies.map(company => 
      company.id === id ? { ...company, isRecommended: !company.isRecommended } : company
    ));
  };

  // 切换认证状态
  const handleToggleVerify = (id: string) => {
    setCompanies(companies.map(company => 
      company.id === id ? { ...company, isVerified: !company.isVerified } : company
    ));
  };

  // 更新服务记录状态
  const handleUpdateServiceStatus = (id: string, status: ServiceRecord['status']) => {
    setServiceRecords(serviceRecords.map(service => 
      service.id === id ? { ...service, status } : service
    ));
  };

  // 保存物流公司
  const handleSaveCompany = (companyData: Partial<LogisticsCompany>) => {
    if (editingCompany) {
      // 编辑现有公司
      setCompanies(companies.map(company => 
        company.id === editingCompany.id 
          ? { ...company, ...companyData, lastUpdated: new Date().toISOString().split('T')[0] }
          : company
      ));
    } else {
      // 添加新公司
      const newCompany: LogisticsCompany = {
        id: Date.now().toString(),
        name: companyData.name || '',
        type: companyData.type || '快递',
        contactPerson: companyData.contactPerson || '',
        phone: companyData.phone || '',
        email: companyData.email || '',
        address: companyData.address || '',
        website: companyData.website || '',
        services: companyData.services || [],
        coverage: companyData.coverage || [],
        vehicles: companyData.vehicles || 0,
        warehouse: companyData.warehouse || '',
        employees: companyData.employees || 0,
        establishedYear: companyData.establishedYear || new Date().getFullYear(),
        businessLicense: companyData.businessLicense || '',
        description: companyData.description || '',
        rating: 0,
        status: 'pending',
        registrationDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0],
        certifications: companyData.certifications || [],
        isVerified: false,
        isRecommended: false
      };
      setCompanies([...companies, newCompany]);
    }
    setShowCompanyModal(false);
    setEditingCompany(null);
  };

  // 保存服务记录
  const handleSaveService = (serviceData: Partial<ServiceRecord>) => {
    if (editingService) {
      // 编辑现有服务记录
      setServiceRecords(serviceRecords.map(service => 
        service.id === editingService.id 
          ? { ...service, ...serviceData }
          : service
      ));
    } else {
      // 添加新服务记录
      const newService: ServiceRecord = {
        id: Date.now().toString(),
        companyId: serviceData.companyId || '',
        companyName: companies.find(c => c.id === serviceData.companyId)?.name || '',
        serviceType: serviceData.serviceType || '',
        clientName: serviceData.clientName || '',
        clientContact: serviceData.clientContact || '',
        origin: serviceData.origin || '',
        destination: serviceData.destination || '',
        cargo: serviceData.cargo || '',
        weight: serviceData.weight || '',
        volume: serviceData.volume || '',
        value: serviceData.value || '',
        date: serviceData.date || new Date().toISOString().split('T')[0],
        status: 'pending',
        cost: serviceData.cost || '',
        notes: serviceData.notes || ''
      };
      setServiceRecords([...serviceRecords, newService]);
    }
    setShowServiceModal(false);
    setEditingService(null);
  };

  // 获取状态标签样式
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      case 'in_transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '正常运营';
      case 'inactive':
        return '暂停服务';
      case 'pending':
        return '待审核';
      case 'suspended':
        return '已暂停';
      case 'in_transit':
        return '运输中';
      case 'delivered':
        return '已送达';
      case 'cancelled':
        return '已取消';
      default:
        return status;
    }
  };

  // 获取星级评分
  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">({rating})</span>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">物流企业管理</h1>
        <Button onClick={() => {
          setEditingCompany(null);
          setShowCompanyModal(true);
        }} className="flex items-center gap-2">
          <Plus size={18} />
          添加物流企业
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">物流企业总数</p>
                <p className="text-2xl font-bold text-gray-900">{companies.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Truck className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">正常运营</p>
                <p className="text-2xl font-bold text-gray-900">{companies.filter(c => c.status === 'active').length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Package className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">待审核企业</p>
                <p className="text-2xl font-bold text-gray-900">{companies.filter(c => c.status === 'pending').length}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <FileText className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">服务记录</p>
                <p className="text-2xl font-bold text-gray-900">{serviceRecords.length}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Navigation className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 选项卡 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'companies'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('companies')}
        >
          物流企业
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'services'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('services')}
        >
          服务记录
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={activeTab === 'companies' ? '搜索企业名称、联系人或类型...' : '搜索企业名称、客户或服务类型...'}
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
                    {activeTab === 'companies' ? '企业状态' : '服务状态'}
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">全部</option>
                    {activeTab === 'companies' ? (
                      <>
                        <option value="active">正常运营</option>
                        <option value="inactive">暂停服务</option>
                        <option value="pending">待审核</option>
                        <option value="suspended">已暂停</option>
                      </>
                    ) : (
                      <>
                        <option value="pending">待处理</option>
                        <option value="in_transit">运输中</option>
                        <option value="delivered">已送达</option>
                        <option value="cancelled">已取消</option>
                      </>
                    )}
                  </select>
                </div>
                {activeTab === 'companies' && (
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">企业类型</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                    >
                      <option value="all">全部</option>
                      <option value="快递">快递</option>
                      <option value="货运">货运</option>
                      <option value="仓储">仓储</option>
                      <option value="第三方物流">第三方物流</option>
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
        {activeTab === 'services' && (
          <Button onClick={() => {
            setEditingService(null);
            setShowServiceModal(true);
          }} className="flex items-center gap-2">
            <Plus size={18} />
            添加服务记录
          </Button>
        )}
      </div>

      {/* 物流企业列表 */}
      {activeTab === 'companies' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    企业信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    联系方式
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    规模
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    服务/覆盖
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    评分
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
                {filteredCompanies.length > 0 ? (
                  filteredCompanies.map((company) => (
                    <tr key={company.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Truck className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                              {company.name}
                              {company.isRecommended && <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full">推荐</span>}
                              {company.isVerified && <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">已认证</span>}
                            </div>
                            <div className="text-sm text-gray-500">{company.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{company.contactPerson}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Phone size={14} />
                          {company.phone}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail size={14} />
                          {company.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center gap-1">
                          <Users size={14} />
                          {company.employees}人
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Truck size={14} />
                          {company.vehicles}辆
                        </div>
                        <div className="text-sm text-gray-500">{company.warehouse}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          <div className="mb-1">服务: {company.services.slice(0, 2).join(', ')}
                            {company.services.length > 2 && `等${company.services.length}项`}
                          </div>
                          <div className="text-gray-500">
                            覆盖: {company.coverage.slice(0, 2).join(', ')}
                            {company.coverage.length > 2 && `等${company.coverage.length}个区域`}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {renderRating(company.rating)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(company.status)}`}>
                          {getStatusText(company.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => {
                            setViewingCompany(company);
                          }}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-blue-600 hover:text-blue-900 mr-3"
                          onClick={() => {
                            setEditingCompany(company);
                            setShowCompanyModal(true);
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900"
                          onClick={() => handleDeleteCompany(company.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的物流企业
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 服务记录列表 */}
      {activeTab === 'services' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    企业/服务
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    客户信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    起止地点
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    货物信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    服务日期
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    费用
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
                {filteredServices.length > 0 ? (
                  filteredServices.map((service) => (
                    <tr key={service.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{service.companyName}</div>
                        <div className="text-sm text-gray-500">{service.serviceType}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{service.clientName}</div>
                        <div className="text-sm text-gray-500">{service.clientContact}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center gap-1">
                          <MapPin size={14} />
                          {service.origin}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Navigation size={14} />
                          {service.destination}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{service.cargo}</div>
                        <div className="text-sm text-gray-500">
                          重量: {service.weight} / 体积: {service.volume}
                        </div>
                        <div className="text-sm text-gray-500">价值: {service.value}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {service.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {service.cost}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(service.status)}`}>
                          {getStatusText(service.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => {
                            setEditingService(service);
                            setShowServiceModal(true);
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <div className="relative inline-block">
                          <select
                            className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={service.status}
                            onChange={(e) => handleUpdateServiceStatus(service.id, e.target.value as ServiceRecord['status'])}
                          >
                            <option value="pending">待处理</option>
                            <option value="in_transit">运输中</option>
                            <option value="delivered">已送达</option>
                            <option value="cancelled">已取消</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的服务记录
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 企业详情模态框 */}
      {viewingCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">企业详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setViewingCompany(null)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-6">
              {/* 基本信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">基本信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">企业名称</p>
                    <p className="font-medium">{viewingCompany.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">企业类型</p>
                    <p className="font-medium">{viewingCompany.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系人</p>
                    <p className="font-medium">{viewingCompany.contactPerson}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium">{viewingCompany.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">邮箱</p>
                    <p className="font-medium">{viewingCompany.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">网站</p>
                    <p className="font-medium">{viewingCompany.website || '未提供'}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">地址</p>
                    <p className="font-medium">{viewingCompany.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">营业执照</p>
                    <p className="font-medium">{viewingCompany.businessLicense}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">成立年份</p>
                    <p className="font-medium">{viewingCompany.establishedYear}年</p>
                  </div>
                </div>
              </div>

              {/* 企业规模 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">企业规模</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">员工数量</p>
                    <p className="font-medium">{viewingCompany.employees}人</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">车辆数量</p>
                    <p className="font-medium">{viewingCompany.vehicles}辆</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">仓储面积</p>
                    <p className="font-medium">{viewingCompany.warehouse}</p>
                  </div>
                </div>
              </div>

              {/* 服务和覆盖区域 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">服务和覆盖区域</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">提供服务</p>
                    <div className="flex flex-wrap gap-2">
                      {viewingCompany.services.map((service, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">覆盖区域</p>
                    <div className="flex flex-wrap gap-2">
                      {viewingCompany.coverage.map((area, index) => (
                        <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 资质认证 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">资质认证</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingCompany.certifications.map((cert, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* 企业描述 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">企业描述</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingCompany.description}
                </p>
              </div>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setViewingCompany(null)}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    setEditingCompany(viewingCompany);
                    setViewingCompany(null);
                    setShowCompanyModal(true);
                  }}
                >
                  编辑
                </button>
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  onClick={() => {
                    handleToggleVerify(viewingCompany.id);
                    setViewingCompany({...viewingCompany, isVerified: !viewingCompany.isVerified});
                  }}
                >
                  {viewingCompany.isVerified ? '取消认证' : '认证企业'}
                </button>
                <button
                  className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
                  onClick={() => {
                    handleToggleRecommend(viewingCompany.id);
                    setViewingCompany({...viewingCompany, isRecommended: !viewingCompany.isRecommended});
                  }}
                >
                  {viewingCompany.isRecommended ? '取消推荐' : '推荐企业'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 企业编辑/添加模态框 */}
      {showCompanyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                {editingCompany ? '编辑物流企业' : '添加物流企业'}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setShowCompanyModal(false);
                  setEditingCompany(null);
                }}
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">企业名称</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.name}
                    id="companyName"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">企业类型</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.type || '快递'}
                    id="companyType"
                  >
                    <option value="快递">快递</option>
                    <option value="货运">货运</option>
                    <option value="仓储">仓储</option>
                    <option value="第三方物流">第三方物流</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.contactPerson}
                    id="contactPerson"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.phone}
                    id="phone"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.email}
                    id="email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">网站</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.website}
                    id="website"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">地址</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingCompany?.address}
                  id="address"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">员工数量</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.employees}
                    id="employees"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">车辆数量</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.vehicles}
                    id="vehicles"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">仓储面积</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.warehouse}
                    id="warehouse"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">营业执照</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.businessLicense}
                    id="businessLicense"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">成立年份</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingCompany?.establishedYear}
                    id="establishedYear"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">提供服务（每行一个）</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingCompany?.services.join('\n')}
                  id="services"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">覆盖区域（每行一个）</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingCompany?.coverage.join('\n')}
                  id="coverage"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">资质认证（每行一个）</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingCompany?.certifications.join('\n')}
                  id="certifications"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">企业描述</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingCompany?.description}
                  id="description"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setShowCompanyModal(false);
                    setEditingCompany(null);
                  }}
                >
                  取消
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    const companyData = {
                      name: (document.getElementById('companyName') as HTMLInputElement).value,
                      type: (document.getElementById('companyType') as HTMLSelectElement).value,
                      contactPerson: (document.getElementById('contactPerson') as HTMLInputElement).value,
                      phone: (document.getElementById('phone') as HTMLInputElement).value,
                      email: (document.getElementById('email') as HTMLInputElement).value,
                      website: (document.getElementById('website') as HTMLInputElement).value,
                      address: (document.getElementById('address') as HTMLInputElement).value,
                      employees: parseInt((document.getElementById('employees') as HTMLInputElement).value) || 0,
                      vehicles: parseInt((document.getElementById('vehicles') as HTMLInputElement).value) || 0,
                      warehouse: (document.getElementById('warehouse') as HTMLInputElement).value,
                      businessLicense: (document.getElementById('businessLicense') as HTMLInputElement).value,
                      establishedYear: parseInt((document.getElementById('establishedYear') as HTMLInputElement).value) || new Date().getFullYear(),
                      services: (document.getElementById('services') as HTMLTextAreaElement).value.split('\n').filter(s => s.trim()),
                      coverage: (document.getElementById('coverage') as HTMLTextAreaElement).value.split('\n').filter(c => c.trim()),
                      certifications: (document.getElementById('certifications') as HTMLTextAreaElement).value.split('\n').filter(c => c.trim()),
                      description: (document.getElementById('description') as HTMLTextAreaElement).value,
                    };
                    handleSaveCompany(companyData);
                  }}
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 服务记录编辑/添加模态框 */}
      {showServiceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                {editingService ? '编辑服务记录' : '添加服务记录'}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setShowServiceModal(false);
                  setEditingService(null);
                }}
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">物流企业</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.companyId}
                    id="companyId"
                  >
                    {companies.map(company => (
                      <option key={company.id} value={company.id}>{company.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">服务类型</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.serviceType}
                    id="serviceType"
                  >
                    <option value="快递配送">快递配送</option>
                    <option value="整车运输">整车运输</option>
                    <option value="零担运输">零担运输</option>
                    <option value="仓储服务">仓储服务</option>
                    <option value="冷链物流">冷链物流</option>
                    <option value="大件运输">大件运输</option>
                    <option value="危险品运输">危险品运输</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">客户名称</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.clientName}
                    id="clientName"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">客户联系方式</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.clientContact}
                    id="clientContact"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">起始地点</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.origin}
                    id="origin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">目的地</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.destination}
                    id="destination"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">货物描述</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingService?.cargo}
                  id="cargo"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">重量</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.weight}
                    id="weight"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">体积</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.volume}
                    id="volume"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">价值</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.value}
                    id="value"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">服务日期</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.date}
                    id="date"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">费用</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingService?.cost}
                    id="cost"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingService?.notes}
                  id="notes"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setShowServiceModal(false);
                    setEditingService(null);
                  }}
                >
                  取消
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    const serviceData = {
                      companyId: (document.getElementById('companyId') as HTMLSelectElement).value,
                      serviceType: (document.getElementById('serviceType') as HTMLSelectElement).value,
                      clientName: (document.getElementById('clientName') as HTMLInputElement).value,
                      clientContact: (document.getElementById('clientContact') as HTMLInputElement).value,
                      origin: (document.getElementById('origin') as HTMLInputElement).value,
                      destination: (document.getElementById('destination') as HTMLInputElement).value,
                      cargo: (document.getElementById('cargo') as HTMLInputElement).value,
                      weight: (document.getElementById('weight') as HTMLInputElement).value,
                      volume: (document.getElementById('volume') as HTMLInputElement).value,
                      value: (document.getElementById('value') as HTMLInputElement).value,
                      date: (document.getElementById('date') as HTMLInputElement).value,
                      cost: (document.getElementById('cost') as HTMLInputElement).value,
                      notes: (document.getElementById('notes') as HTMLTextAreaElement).value,
                    };
                    handleSaveService(serviceData);
                  }}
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

export default LogisticsManagement;