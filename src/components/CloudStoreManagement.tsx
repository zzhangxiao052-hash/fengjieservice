import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye, Trash2, Filter, ChevronDown, Calendar, MapPin, ShoppingBag, Package, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle, BarChart3, FileText, Download, Upload, Star, Users, DollarSign, ShoppingCart, MessageSquare, Award, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface CloudStore {
  id: string;
  name: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  category: 'food' | 'retail' | 'service' | 'digital' | 'manufacturing' | 'other';
  categoryName: string;
  description: string;
  logo: string;
  banner: string;
  images: string[];
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  contactPhone: string;
  contactEmail: string;
  businessHours: string;
  establishedDate: string;
  businessLicense: string;
  legalRepresentative: string;
  registeredCapital: string;
  businessScope: string;
  tags: string[];
  rating: number;
  reviews: number;
  followers: number;
  products: number;
  orders: number;
  revenue: number;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  verified: boolean;
  featured: boolean;
  joinDate: string;
  lastActiveDate: string;
}

interface Product {
  id: string;
  storeId: string;
  storeName: string;
  name: string;
  description: string;
  category: string;
  price: number;
  originalPrice?: number;
  images: string[];
  inventory: number;
  sold: number;
  views: number;
  rating: number;
  reviews: number;
  status: 'active' | 'inactive' | 'out_of_stock';
  featured: boolean;
  tags: string[];
  specifications?: string;
  publishDate: string;
  lastUpdated: string;
}

interface Order {
  id: string;
  storeId: string;
  storeName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentMethod: string;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  orderDate: string;
  deliveryDate?: string;
  trackingNumber?: string;
  notes?: string;
}

const CloudStoreManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stores' | 'products' | 'orders'>('stores');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showStoreDetailModal, setShowStoreDetailModal] = useState(false);
  const [showProductDetailModal, setShowProductDetailModal] = useState(false);
  const [showOrderDetailModal, setShowOrderDetailModal] = useState(false);
  const [showEditStoreModal, setShowEditStoreModal] = useState(false);
  const [showEditProductModal, setShowEditProductModal] = useState(false);
  const [viewingStore, setViewingStore] = useState<CloudStore | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const [editingStore, setEditingStore] = useState<CloudStore | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // 模拟云商店铺数据
  const [stores, setStores] = useState<CloudStore[]>([
    {
      id: '1',
      name: '奉节脐橙直销店',
      ownerId: 'owner1',
      ownerName: '张果老',
      ownerPhone: '138****5678',
      ownerEmail: 'zhang@example.com',
      category: 'food',
      categoryName: '食品生鲜',
      description: '专业销售奉节脐橙、夔门柚子等本地特色水果，保证新鲜，产地直供。',
      logo: '/images/store_logo_1.jpg',
      banner: '/images/store_banner_1.jpg',
      images: ['/images/store_1_1.jpg', '/images/store_1_2.jpg'],
      address: '重庆市奉节县永安街道夔州路168号',
      location: { latitude: 30.9728, longitude: 109.5325 },
      contactPhone: '023-56551234',
      contactEmail: 'navelorange@example.com',
      businessHours: '08:00-20:00',
      establishedDate: '2020-03-15',
      businessLicense: '91500233MA61234567',
      legalRepresentative: '张果老',
      registeredCapital: '50万元',
      businessScope: '水果销售、农产品加工、电子商务',
      tags: ['奉节脐橙', '夔门柚子', '本地特产', '产地直供'],
      rating: 4.8,
      reviews: 256,
      followers: 1250,
      products: 12,
      orders: 892,
      revenue: 456000,
      status: 'active',
      verified: true,
      featured: true,
      joinDate: '2020-03-15',
      lastActiveDate: '2023-12-01'
    },
    {
      id: '2',
      name: '三峡特产商城',
      ownerId: 'owner2',
      ownerName: '李三峡',
      ownerPhone: '139****1234',
      ownerEmail: 'li@example.com',
      category: 'retail',
      categoryName: '特产零售',
      description: '销售三峡地区各类特色产品，包括茶叶、腊肉、工艺品等，品种齐全。',
      logo: '/images/store_logo_2.jpg',
      banner: '/images/store_banner_2.jpg',
      images: ['/images/store_2_1.jpg', '/images/store_2_2.jpg'],
      address: '重庆市奉节县鱼复街道白帝城路88号',
      location: { latitude: 31.0256, longitude: 109.5346 },
      contactPhone: '023-56552345',
      contactEmail: 'sanxia@example.com',
      businessHours: '09:00-21:00',
      establishedDate: '2019-07-20',
      businessLicense: '91500233MA61345678',
      legalRepresentative: '李三峡',
      registeredCapital: '100万元',
      businessScope: '特产销售、工艺品零售、土特产加工',
      tags: ['三峡特产', '茶叶', '腊肉', '工艺品'],
      rating: 4.6,
      reviews: 189,
      followers: 980,
      products: 35,
      orders: 657,
      revenue: 324000,
      status: 'active',
      verified: true,
      featured: false,
      joinDate: '2019-07-20',
      lastActiveDate: '2023-11-30'
    }
  ]);

  // 模拟商品数据
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      storeId: '1',
      storeName: '奉节脐橙直销店',
      name: '奉节脐橙 5斤装',
      description: '精选奉节本地优质脐橙，果肉饱满，汁多味甜，富含维生素C。',
      category: '水果',
      price: 39.9,
      originalPrice: 49.9,
      images: ['/images/product_1_1.jpg', '/images/product_1_2.jpg'],
      inventory: 500,
      sold: 1234,
      views: 3456,
      rating: 4.8,
      reviews: 156,
      status: 'active',
      featured: true,
      tags: ['脐橙', '水果', '奉节特产', '新鲜水果'],
      specifications: '净重: 5斤, 产地: 重庆奉节, 保质期: 15天',
      publishDate: '2023-10-15',
      lastUpdated: '2023-11-20'
    },
    {
      id: '2',
      storeId: '1',
      storeName: '奉节脐橙直销店',
      name: '夔门柚子 10斤装',
      description: '夔门柚子是奉节特产，果大皮薄，果肉脆嫩，酸甜适中。',
      category: '水果',
      price: 59.9,
      originalPrice: 79.9,
      images: ['/images/product_2_1.jpg', '/images/product_2_2.jpg'],
      inventory: 300,
      sold: 567,
      views: 1890,
      rating: 4.7,
      reviews: 89,
      status: 'active',
      featured: false,
      tags: ['夔门柚子', '水果', '奉节特产', '柚子'],
      specifications: '净重: 10斤, 产地: 重庆奉节, 保质期: 20天',
      publishDate: '2023-09-20',
      lastUpdated: '2023-11-15'
    }
  ]);

  // 模拟订单数据
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      storeId: '1',
      storeName: '奉节脐橙直销店',
      customerId: 'customer1',
      customerName: '刘先生',
      customerPhone: '138****1111',
      customerAddress: '重庆市渝北区新牌坊一路88号',
      products: [
        {
          productId: '1',
          productName: '奉节脐橙 5斤装',
          quantity: 2,
          price: 39.9,
          image: '/images/product_1_1.jpg'
        }
      ],
      subtotal: 79.8,
      shippingFee: 12,
      discount: 10,
      total: 81.8,
      status: 'delivered',
      paymentMethod: '微信支付',
      paymentStatus: 'paid',
      orderDate: '2023-11-25',
      deliveryDate: '2023-11-27',
      trackingNumber: 'SF1234567890',
      notes: '请在工作日送货'
    }
  ]);

  // 店铺类别列表
  const storeCategories = [
    { value: 'all', label: '全部' },
    { value: 'food', label: '食品生鲜' },
    { value: 'retail', label: '特产零售' },
    { value: 'service', label: '餐饮服务' },
    { value: 'digital', label: '文创产品' },
    { value: 'manufacturing', label: '制造业' },
    { value: 'other', label: '其他' }
  ];

  // 店铺状态列表
  const storeStatuses = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '活跃' },
    { value: 'inactive', label: '非活跃' },
    { value: 'pending', label: '待审核' },
    { value: 'suspended', label: '已暂停' }
  ];

  // 商品状态列表
  const productStatuses = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '上架' },
    { value: 'inactive', label: '下架' },
    { value: 'out_of_stock', label: '缺货' }
  ];

  // 订单状态列表
  const orderStatuses = [
    { value: 'all', label: '全部' },
    { value: 'pending', label: '待确认' },
    { value: 'confirmed', label: '已确认' },
    { value: 'processing', label: '处理中' },
    { value: 'shipped', label: '已发货' },
    { value: 'delivered', label: '已送达' },
    { value: 'cancelled', label: '已取消' },
    { value: 'refunded', label: '已退款' }
  ];

  // 过滤店铺列表
  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || store.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || store.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // 过滤商品列表
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // 过滤订单列表
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // 查看店铺详情
  const handleViewStore = (store: CloudStore) => {
    setViewingStore(store);
    setShowStoreDetailModal(true);
  };

  // 查看商品详情
  const handleViewProduct = (product: Product) => {
    setViewingProduct(product);
    setShowProductDetailModal(true);
  };

  // 查看订单详情
  const handleViewOrder = (order: Order) => {
    setViewingOrder(order);
    setShowOrderDetailModal(true);
  };

  // 获取店铺状态标签样式
  const getStoreStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取店铺状态文本
  const getStoreStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '活跃';
      case 'inactive':
        return '非活跃';
      case 'pending':
        return '待审核';
      case 'suspended':
        return '已暂停';
      default:
        return status;
    }
  };

  // 获取商品状态标签样式
  const getProductStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取商品状态文本
  const getProductStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '上架';
      case 'inactive':
        return '下架';
      case 'out_of_stock':
        return '缺货';
      default:
        return status;
    }
  };

  // 获取订单状态标签样式
  const getOrderStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-purple-100 text-purple-800';
      case 'shipped':
        return 'bg-indigo-100 text-indigo-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取订单状态文本
  const getOrderStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待确认';
      case 'confirmed':
        return '已确认';
      case 'processing':
        return '处理中';
      case 'shipped':
        return '已发货';
      case 'delivered':
        return '已送达';
      case 'cancelled':
        return '已取消';
      case 'refunded':
        return '已退款';
      default:
        return status;
    }
  };

  // 获取支付状态标签样式
  const getPaymentStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'unpaid':
        return 'bg-red-100 text-red-800';
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取支付状态文本
  const getPaymentStatusText = (status: string) => {
    switch (status) {
      case 'unpaid':
        return '未支付';
      case 'paid':
        return '已支付';
      case 'refunded':
        return '已退款';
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
        <h1 className="text-3xl font-bold text-gray-800">云商店铺管理</h1>
        <Button onClick={() => {}} className="flex items-center gap-2">
          <Plus size={18} />
          添加店铺
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总店铺数</p>
                <p className="text-2xl font-bold text-gray-900">{stores.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Store className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">活跃店铺</p>
                <p className="text-2xl font-bold text-gray-900">{stores.filter(s => s.status === 'active').length}</p>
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
                <p className="text-sm font-medium text-gray-600">总商品数</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Package className="h-6 w-6 text-purple-600" />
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
                  ¥{stores.reduce((sum, store) => sum + store.revenue, 0).toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 选项卡 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'stores'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('stores')}
        >
          店铺管理
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'products'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('products')}
        >
          商品管理
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'orders'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('orders')}
        >
          订单管理
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={activeTab === 'stores' ? "搜索店铺名称、店主或描述..." : activeTab === 'products' ? "搜索商品名称、店铺或描述..." : "搜索订单ID、店铺或客户..."}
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
                    {activeTab === 'stores' ? '店铺状态' : activeTab === 'products' ? '商品状态' : '订单状态'}
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    {(activeTab === 'stores' ? storeStatuses : activeTab === 'products' ? productStatuses : orderStatuses).map(status => (
                      <option key={status.value} value={status.value}>{status.label}</option>
                    ))}
                  </select>
                </div>
                {activeTab === 'stores' && (
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">店铺类别</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      {storeCategories.map(category => (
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

      {/* 店铺列表 */}
      {activeTab === 'stores' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    店铺信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    店主
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    类别
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    商品/订单
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    营业额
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
                {filteredStores.length > 0 ? (
                  filteredStores.map((store) => (
                    <tr key={store.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Store className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 flex items-center">
                              {store.name}
                              {store.featured && <Star className="h-4 w-4 text-yellow-500 ml-1" />}
                              {store.verified && <CheckCircle className="h-4 w-4 text-green-500 ml-1" />}
                            </div>
                            <div className="text-sm text-gray-500">{store.address}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{store.ownerName}</div>
                        <div className="text-sm text-gray-500">{store.ownerPhone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{store.categoryName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{store.products} 商品</div>
                        <div className="text-sm text-gray-500">{store.orders} 订单</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">¥{store.revenue.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center">
                          {store.rating} <Star className="h-4 w-4 text-yellow-500 ml-1" />
                          <span className="text-sm text-gray-500 ml-1">({store.reviews})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStoreStatusBadgeClass(store.status)}`}>
                          {getStoreStatusText(store.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => handleViewStore(store)}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的店铺
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 商品列表 */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    商品信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    店铺
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    价格
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    库存/销量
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
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-md overflow-hidden">
                            <img src={product.images[0]} alt={product.name} className="h-10 w-10 object-cover" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 flex items-center">
                              {product.name}
                              {product.featured && <Star className="h-4 w-4 text-yellow-500 ml-1" />}
                            </div>
                            <div className="text-sm text-gray-500">{product.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{product.storeName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">¥{product.price}</div>
                        {product.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">¥{product.originalPrice}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{product.inventory} 库存</div>
                        <div className="text-sm text-gray-500">{product.sold} 已售</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center">
                          {product.rating} <Star className="h-4 w-4 text-yellow-500 ml-1" />
                          <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getProductStatusBadgeClass(product.status)}`}>
                          {getProductStatusText(product.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => handleViewProduct(product)}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的商品
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 订单列表 */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    订单信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    店铺/客户
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    订单金额
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    订单日期
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    订单状态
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
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                        <div className="text-sm text-gray-500">{order.products.length} 件商品</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{order.storeName}</div>
                        <div className="text-sm text-gray-500">{order.customerName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">¥{order.total}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{order.orderDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getOrderStatusBadgeClass(order.status)}`}>
                          {getOrderStatusText(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusBadgeClass(order.paymentStatus)}`}>
                          {getPaymentStatusText(order.paymentStatus)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900"
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的订单
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 店铺详情模态框 */}
      {showStoreDetailModal && viewingStore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">店铺详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowStoreDetailModal(false)}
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
                    <p className="text-sm text-gray-600">店铺名称</p>
                    <p className="font-medium flex items-center">
                      {viewingStore.name}
                      {viewingStore.featured && <Star className="h-4 w-4 text-yellow-500 ml-2" />}
                      {viewingStore.verified && <CheckCircle className="h-4 w-4 text-green-500 ml-2" />}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">店铺类别</p>
                    <p className="font-medium">{viewingStore.categoryName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">店主姓名</p>
                    <p className="font-medium">{viewingStore.ownerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium">{viewingStore.ownerPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">邮箱</p>
                    <p className="font-medium">{viewingStore.ownerEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStoreStatusBadgeClass(viewingStore.status)}`}>
                      {getStoreStatusText(viewingStore.status)}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">店铺地址</p>
                    <p className="font-medium flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {viewingStore.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* 店铺描述 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">店铺描述</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingStore.description}
                </p>
              </div>

              {/* 营业信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">营业信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">营业时间</p>
                    <p className="font-medium">{viewingStore.businessHours}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">成立日期</p>
                    <p className="font-medium">{viewingStore.establishedDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">营业执照</p>
                    <p className="font-medium">{viewingStore.businessLicense}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">法定代表人</p>
                    <p className="font-medium">{viewingStore.legalRepresentative}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">注册资本</p>
                    <p className="font-medium">{viewingStore.registeredCapital}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">经营范围</p>
                    <p className="font-medium">{viewingStore.businessScope}</p>
                  </div>
                </div>
              </div>

              {/* 统计数据 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">统计数据</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">商品数量</p>
                    <p className="font-medium">{viewingStore.products}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">订单数量</p>
                    <p className="font-medium">{viewingStore.orders}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">营业额</p>
                    <p className="font-medium">¥{viewingStore.revenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">关注者</p>
                    <p className="font-medium">{viewingStore.followers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">评分</p>
                    <p className="font-medium flex items-center">
                      {viewingStore.rating} <Star className="h-4 w-4 text-yellow-500 ml-1" />
                      <span className="text-sm text-gray-500 ml-1">({viewingStore.reviews}条评价)</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">加入日期</p>
                    <p className="font-medium">{viewingStore.joinDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">最后活跃</p>
                    <p className="font-medium">{viewingStore.lastActiveDate}</p>
                  </div>
                </div>
              </div>

              {/* 标签 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingStore.tags.map((tag, index) => (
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
                  onClick={() => setShowStoreDetailModal(false)}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => setShowStoreDetailModal(false)}
                >
                  编辑
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 商品详情模态框 */}
      {showProductDetailModal && viewingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">商品详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowProductDetailModal(false)}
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
                    <p className="text-sm text-gray-600">商品名称</p>
                    <p className="font-medium flex items-center">
                      {viewingProduct.name}
                      {viewingProduct.featured && <Star className="h-4 w-4 text-yellow-500 ml-2" />}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">所属店铺</p>
                    <p className="font-medium">{viewingProduct.storeName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">商品类别</p>
                    <p className="font-medium">{viewingProduct.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getProductStatusBadgeClass(viewingProduct.status)}`}>
                      {getProductStatusText(viewingProduct.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 商品描述 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">商品描述</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingProduct.description}
                </p>
              </div>

              {/* 规格参数 */}
              {viewingProduct.specifications && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">规格参数</h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                    {viewingProduct.specifications}
                  </p>
                </div>
              )}

              {/* 价格和库存 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">价格和库存</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">售价</p>
                    <p className="font-medium">¥{viewingProduct.price}</p>
                  </div>
                  {viewingProduct.originalPrice && (
                    <div>
                      <p className="text-sm text-gray-600">原价</p>
                      <p className="font-medium line-through">¥{viewingProduct.originalPrice}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-600">库存</p>
                    <p className="font-medium">{viewingProduct.inventory}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">已售</p>
                    <p className="font-medium">{viewingProduct.sold}</p>
                  </div>
                </div>
              </div>

              {/* 统计数据 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">统计数据</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">浏览量</p>
                    <p className="font-medium">{viewingProduct.views}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">评分</p>
                    <p className="font-medium flex items-center">
                      {viewingProduct.rating} <Star className="h-4 w-4 text-yellow-500 ml-1" />
                      <span className="text-sm text-gray-500 ml-1">({viewingProduct.reviews}条评价)</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">发布日期</p>
                    <p className="font-medium">{viewingProduct.publishDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">最后更新</p>
                    <p className="font-medium">{viewingProduct.lastUpdated}</p>
                  </div>
                </div>
              </div>

              {/* 标签 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingProduct.tags.map((tag, index) => (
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
                  onClick={() => setShowProductDetailModal(false)}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => setShowProductDetailModal(false)}
                >
                  编辑
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 订单详情模态框 */}
      {showOrderDetailModal && viewingOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">订单详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowOrderDetailModal(false)}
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
                    <p className="text-sm text-gray-600">订单编号</p>
                    <p className="font-medium">#{viewingOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">店铺名称</p>
                    <p className="font-medium">{viewingOrder.storeName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">客户姓名</p>
                    <p className="font-medium">{viewingOrder.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium">{viewingOrder.customerPhone}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">收货地址</p>
                    <p className="font-medium flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {viewingOrder.customerAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* 商品列表 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">商品列表</h3>
                <div className="border border-gray-200 rounded-md overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          商品
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          单价
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          数量
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          小计
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {viewingOrder.products.map((product, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 bg-gray-200 rounded-md overflow-hidden">
                                <img src={product.image} alt={product.productName} className="h-8 w-8 object-cover" />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{product.productName}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                            ¥{product.price}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                            {product.quantity}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                            ¥{(product.price * product.quantity).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 订单金额 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">订单金额</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">商品小计</span>
                    <span className="font-medium">¥{viewingOrder.subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">运费</span>
                    <span className="font-medium">¥{viewingOrder.shippingFee}</span>
                  </div>
                  {viewingOrder.discount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">优惠</span>
                      <span className="font-medium text-red-600">-¥{viewingOrder.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-semibold">总计</span>
                    <span className="font-semibold">¥{viewingOrder.total}</span>
                  </div>
                </div>
              </div>

              {/* 订单状态 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">订单状态</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">订单状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getOrderStatusBadgeClass(viewingOrder.status)}`}>
                      {getOrderStatusText(viewingOrder.status)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">支付状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusBadgeClass(viewingOrder.paymentStatus)}`}>
                      {getPaymentStatusText(viewingOrder.paymentStatus)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">支付方式</p>
                    <p className="font-medium">{viewingOrder.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">下单时间</p>
                    <p className="font-medium">{viewingOrder.orderDate}</p>
                  </div>
                  {viewingOrder.deliveryDate && (
                    <div>
                      <p className="text-sm text-gray-600">送达时间</p>
                      <p className="font-medium">{viewingOrder.deliveryDate}</p>
                    </div>
                  )}
                  {viewingOrder.trackingNumber && (
                    <div>
                      <p className="text-sm text-gray-600">物流单号</p>
                      <p className="font-medium">{viewingOrder.trackingNumber}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 备注 */}
              {viewingOrder.notes && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">备注</h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                    {viewingOrder.notes}
                  </p>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowOrderDetailModal(false)}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => setShowOrderDetailModal(false)}
                >
                  处理订单
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CloudStoreManagement;