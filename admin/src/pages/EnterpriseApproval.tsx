import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye, Trash2, Check, X, FileText, Calendar, Building, User, Mail, Phone, MapPin, Filter, ChevronDown, AlertCircle, Download, Upload, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface EnterpriseApplication {
  id: string;
  companyName: string;
  legalPerson: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  businessLicense: string;
  unifiedSocialCreditCode: string;
  registeredCapital: string;
  establishmentDate: string;
  businessScope: string;
  industryType: string;
  enterpriseType: string;
  employees: number;
  website?: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected' | 'supplemented';
  applicationDate: string;
  reviewerId?: string;
  reviewerName?: string;
  reviewDate?: string;
  reviewComment?: string;
  requiredDocuments: string[]; // 必需文件列表
  uploadedDocuments: Document[]; // 已上传文件列表
  missingDocuments: string[]; // 缺失文件列表
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  financialInfo: {
    registeredCapital: string;
    annualRevenue?: string;
    taxNumber?: string;
    bankAccount?: string;
  };
}

interface Document {
  id: string;
  name: string;
  type: string; // 营业执照, 税务登记证, 组织机构代码证, 法人身份证等
  url: string;
  uploadDate: string;
  status: 'approved' | 'rejected' | 'pending';
  comment?: string;
}

const EnterpriseApproval: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [viewingApplication, setViewingApplication] = useState<EnterpriseApplication | null>(null);
  const [reviewingApplication, setReviewingApplication] = useState<EnterpriseApplication | null>(null);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'request_supplement'>('approve');
  const [reviewComment, setReviewComment] = useState('');

  // 模拟企业入驻申请数据
  const [applications, setApplications] = useState<EnterpriseApplication[]>([
    {
      id: '1',
      companyName: '奉节县智慧科技有限公司',
      legalPerson: '张三',
      contactPerson: '李四',
      phone: '138****5678',
      email: 'contact@smarttech.com',
      address: '重庆市奉节县永安街道科技园区88号',
      businessLicense: '91500226MA5Y8XXXXX',
      unifiedSocialCreditCode: '91500226MA5Y8XXXXX',
      registeredCapital: '500万元',
      establishmentDate: '2020-05-15',
      businessScope: '软件开发、信息技术服务、系统集成',
      industryType: '信息技术',
      enterpriseType: '有限责任公司',
      employees: 50,
      website: 'www.smarttech.com',
      description: '专注于智慧城市解决方案的高科技企业，拥有多项自主知识产权。',
      status: 'pending',
      applicationDate: '2023-11-15',
      requiredDocuments: ['营业执照', '法人身份证', '税务登记证', '组织机构代码证'],
      uploadedDocuments: [
        {
          id: '1',
          name: '营业执照.pdf',
          type: '营业执照',
          url: '/documents/business_license_1.pdf',
          uploadDate: '2023-11-15',
          status: 'pending'
        },
        {
          id: '2',
          name: '法人身份证.pdf',
          type: '法人身份证',
          url: '/documents/legal_person_id_1.pdf',
          uploadDate: '2023-11-15',
          status: 'pending'
        },
        {
          id: '3',
          name: '税务登记证.pdf',
          type: '税务登记证',
          url: '/documents/tax_registration_1.pdf',
          uploadDate: '2023-11-15',
          status: 'pending'
        },
        {
          id: '4',
          name: '组织机构代码证.pdf',
          type: '组织机构代码证',
          url: '/documents/organization_code_1.pdf',
          uploadDate: '2023-11-15',
          status: 'pending'
        }
      ],
      missingDocuments: [],
      contactInfo: {
        phone: '138****5678',
        email: 'contact@smarttech.com',
        address: '重庆市奉节县永安街道科技园区88号'
      },
      financialInfo: {
        registeredCapital: '500万元',
        annualRevenue: '1200万元',
        taxNumber: '91500226MA5Y8XXXXX',
        bankAccount: '6222023100001234567'
      }
    },
    {
      id: '2',
      companyName: '三峡农产品加工有限公司',
      legalPerson: '王五',
      contactPerson: '赵六',
      phone: '139****1234',
      email: 'info@sanxiaagri.com',
      address: '重庆市奉节县康乐镇工业园区12号',
      businessLicense: '91500226MA5Y7XXXXX',
      unifiedSocialCreditCode: '91500226MA5Y7XXXXX',
      registeredCapital: '1000万元',
      establishmentDate: '2018-03-20',
      businessScope: '农产品加工、销售、进出口贸易',
      industryType: '农产品加工',
      enterpriseType: '股份有限公司',
      employees: 120,
      website: 'www.sanxiaagri.com',
      description: '专业从事农产品加工和销售的企业，产品远销国内外。',
      status: 'supplemented',
      applicationDate: '2023-10-20',
      reviewerId: 'admin001',
      reviewerName: '管理员',
      reviewDate: '2023-11-10',
      reviewComment: '请补充提供近一年的财务报表。',
      requiredDocuments: ['营业执照', '法人身份证', '税务登记证', '组织机构代码证', '财务报表'],
      uploadedDocuments: [
        {
          id: '5',
          name: '营业执照.pdf',
          type: '营业执照',
          url: '/documents/business_license_2.pdf',
          uploadDate: '2023-10-20',
          status: 'approved'
        },
        {
          id: '6',
          name: '法人身份证.pdf',
          type: '法人身份证',
          url: '/documents/legal_person_id_2.pdf',
          uploadDate: '2023-10-20',
          status: 'approved'
        },
        {
          id: '7',
          name: '税务登记证.pdf',
          type: '税务登记证',
          url: '/documents/tax_registration_2.pdf',
          uploadDate: '2023-10-20',
          status: 'approved'
        },
        {
          id: '8',
          name: '组织机构代码证.pdf',
          type: '组织机构代码证',
          url: '/documents/organization_code_2.pdf',
          uploadDate: '2023-10-20',
          status: 'approved'
        }
      ],
      missingDocuments: ['财务报表'],
      contactInfo: {
        phone: '139****1234',
        email: 'info@sanxiaagri.com',
        address: '重庆市奉节县康乐镇工业园区12号'
      },
      financialInfo: {
        registeredCapital: '1000万元',
        annualRevenue: '3000万元',
        taxNumber: '91500226MA5Y7XXXXX',
        bankAccount: '6222023100007654321'
      }
    },
    {
      id: '3',
      companyName: '渝东物流服务有限公司',
      legalPerson: '钱七',
      contactPerson: '孙八',
      phone: '137****9876',
      email: 'service@yudonglogistics.com',
      address: '重庆市奉节县鱼复街道物流园区5号',
      businessLicense: '91500226MA5Y9XXXXX',
      unifiedSocialCreditCode: '91500226MA5Y9XXXXX',
      registeredCapital: '300万元',
      establishmentDate: '2019-08-10',
      businessScope: '货物运输、仓储服务、物流信息咨询',
      industryType: '物流服务',
      enterpriseType: '有限责任公司',
      employees: 35,
      description: '提供全方位物流解决方案的企业，拥有专业的运输团队和仓储设施。',
      status: 'rejected',
      applicationDate: '2023-09-15',
      reviewerId: 'admin002',
      reviewerName: '审核员',
      reviewDate: '2023-10-05',
      reviewComment: '企业资质不符合园区入驻标准，建议完善后再申请。',
      requiredDocuments: ['营业执照', '法人身份证', '税务登记证', '组织机构代码证', '道路运输经营许可证'],
      uploadedDocuments: [
        {
          id: '9',
          name: '营业执照.pdf',
          type: '营业执照',
          url: '/documents/business_license_3.pdf',
          uploadDate: '2023-09-15',
          status: 'rejected'
        },
        {
          id: '10',
          name: '法人身份证.pdf',
          type: '法人身份证',
          url: '/documents/legal_person_id_3.pdf',
          uploadDate: '2023-09-15',
          status: 'rejected'
        },
        {
          id: '11',
          name: '税务登记证.pdf',
          type: '税务登记证',
          url: '/documents/tax_registration_3.pdf',
          uploadDate: '2023-09-15',
          status: 'rejected'
        },
        {
          id: '12',
          name: '组织机构代码证.pdf',
          type: '组织机构代码证',
          url: '/documents/organization_code_3.pdf',
          uploadDate: '2023-09-15',
          status: 'rejected'
        }
      ],
      missingDocuments: ['道路运输经营许可证'],
      contactInfo: {
        phone: '137****9876',
        email: 'service@yudonglogistics.com',
        address: '重庆市奉节县鱼复街道物流园区5号'
      },
      financialInfo: {
        registeredCapital: '300万元',
        annualRevenue: '800万元',
        taxNumber: '91500226MA5Y9XXXXX',
        bankAccount: '6222023100009876543'
      }
    }
  ]);

  // 行业类型列表
  const industryTypes = ['信息技术', '农产品加工', '物流服务', '制造业', '金融服务', '生物医药', '新能源', '文化旅游'];

  // 过滤申请列表
  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.legalPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === 'all' || app.status === activeTab;
    const matchesIndustry = filterIndustry === 'all' || app.industryType === filterIndustry;
    
    return matchesSearch && matchesTab && matchesIndustry;
  });

  // 查看申请详情
  const handleViewApplication = (application: EnterpriseApplication) => {
    setViewingApplication(application);
    setShowDetailModal(true);
  };

  // 审核申请
  const handleReviewApplication = (application: EnterpriseApplication, action: 'approve' | 'reject' | 'request_supplement') => {
    setReviewingApplication(application);
    setReviewAction(action);
    setReviewComment('');
    setShowReviewModal(true);
  };

  // 提交审核结果
  const handleSubmitReview = () => {
    if (!reviewingApplication) return;

    const updatedApplications = applications.map(app => {
      if (app.id === reviewingApplication.id) {
        return {
          ...app,
          status: reviewAction === 'approve' ? 'approved' : reviewAction === 'reject' ? 'rejected' : 'supplemented',
          reviewerId: 'admin001', // 当前管理员ID
          reviewerName: '管理员', // 当前管理员名称
          reviewDate: new Date().toISOString().split('T')[0],
          reviewComment: reviewComment
        };
      }
      return app;
    });

    setApplications(updatedApplications);
    setShowReviewModal(false);
    setReviewingApplication(null);
    setReviewComment('');
  };

  // 获取状态标签样式
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'supplemented':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待审核';
      case 'approved':
        return '已通过';
      case 'rejected':
        return '已拒绝';
      case 'supplemented':
        return '需补充材料';
      default:
        return status;
    }
  };

  // 获取文件状态标签样式
  const getDocumentStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取文件状态文本
  const getDocumentStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return '已审核';
      case 'rejected':
        return '已拒绝';
      case 'pending':
        return '待审核';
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
        <h1 className="text-3xl font-bold text-gray-800">企业入驻审核</h1>
        <Button onClick={() => {}} className="flex items-center gap-2">
          <Upload size={18} />
          导入申请
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">待审核</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'pending').length}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">已通过</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'approved').length}</p>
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
                <p className="text-sm font-medium text-gray-600">已拒绝</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'rejected').length}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">需补充材料</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'supplemented').length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <AlertCircle className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 选项卡 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'pending'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('pending')}
        >
          待审核
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'approved'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('approved')}
        >
          已通过
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'rejected'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('rejected')}
        >
          已拒绝
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'supplemented'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('supplemented')}
        >
          需补充材料
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'all'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('all')}
        >
          全部
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="搜索企业名称、法人或联系人..."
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">行业类型</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterIndustry}
                    onChange={(e) => setFilterIndustry(e.target.value)}
                  >
                    <option value="all">全部</option>
                    {industryTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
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

      {/* 申请列表 */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  企业信息
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  法人/联系人
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  行业/类型
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  注册资本
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  申请日期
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
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <tr key={application.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{application.companyName}</div>
                          <div className="text-sm text-gray-500">统一社会信用代码: {application.unifiedSocialCreditCode}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{application.legalPerson}</div>
                      <div className="text-sm text-gray-500">{application.contactPerson}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Phone size={14} />
                        {application.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{application.industryType}</div>
                      <div className="text-sm text-gray-500">{application.enterpriseType}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {application.registeredCapital}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {application.applicationDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(application.status)}`}>
                        {getStatusText(application.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        className="text-indigo-600 hover:text-indigo-900 mr-3"
                        onClick={() => handleViewApplication(application)}
                      >
                        <Eye size={16} />
                      </button>
                      {application.status === 'pending' && (
                        <>
                          <button
                            className="text-green-600 hover:text-green-900 mr-3"
                            onClick={() => handleReviewApplication(application, 'approve')}
                          >
                            <Check size={16} />
                          </button>
                          <button
                            className="text-red-600 hover:text-red-900 mr-3"
                            onClick={() => handleReviewApplication(application, 'reject')}
                          >
                            <X size={16} />
                          </button>
                          <button
                            className="text-blue-600 hover:text-blue-900"
                            onClick={() => handleReviewApplication(application, 'request_supplement')}
                          >
                            <AlertCircle size={16} />
                          </button>
                        </>
                      )}
                      {application.status === 'supplemented' && (
                        <>
                          <button
                            className="text-green-600 hover:text-green-900 mr-3"
                            onClick={() => handleReviewApplication(application, 'approve')}
                          >
                            <Check size={16} />
                          </button>
                          <button
                            className="text-red-600 hover:text-red-900"
                            onClick={() => handleReviewApplication(application, 'reject')}
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                    没有找到匹配的申请
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 申请详情模态框 */}
      {showDetailModal && viewingApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">企业入驻申请详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowDetailModal(false)}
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
                    <p className="font-medium">{viewingApplication.companyName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">统一社会信用代码</p>
                    <p className="font-medium">{viewingApplication.unifiedSocialCreditCode}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">法人代表</p>
                    <p className="font-medium">{viewingApplication.legalPerson}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系人</p>
                    <p className="font-medium">{viewingApplication.contactPerson}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium">{viewingApplication.contactInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">邮箱</p>
                    <p className="font-medium">{viewingApplication.contactInfo.email}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">企业地址</p>
                    <p className="font-medium">{viewingApplication.contactInfo.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">成立日期</p>
                    <p className="font-medium">{viewingApplication.establishmentDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">企业类型</p>
                    <p className="font-medium">{viewingApplication.enterpriseType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">行业类型</p>
                    <p className="font-medium">{viewingApplication.industryType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">员工人数</p>
                    <p className="font-medium">{viewingApplication.employees}人</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">注册资本</p>
                    <p className="font-medium">{viewingApplication.financialInfo.registeredCapital}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">年营业额</p>
                    <p className="font-medium">{viewingApplication.financialInfo.annualRevenue || '未提供'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">网站</p>
                    <p className="font-medium">{viewingApplication.website || '未提供'}</p>
                  </div>
                </div>
              </div>

              {/* 经营范围 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">经营范围</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingApplication.businessScope}
                </p>
              </div>

              {/* 企业描述 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">企业描述</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingApplication.description}
                </p>
              </div>

              {/* 财务信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">财务信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">注册资本</p>
                    <p className="font-medium">{viewingApplication.financialInfo.registeredCapital}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">年营业额</p>
                    <p className="font-medium">{viewingApplication.financialInfo.annualRevenue || '未提供'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">税务登记号</p>
                    <p className="font-medium">{viewingApplication.financialInfo.taxNumber || '未提供'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">银行账户</p>
                    <p className="font-medium">{viewingApplication.financialInfo.bankAccount || '未提供'}</p>
                  </div>
                </div>
              </div>

              {/* 申请信息 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">申请信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">申请日期</p>
                    <p className="font-medium">{viewingApplication.applicationDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">申请状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(viewingApplication.status)}`}>
                      {getStatusText(viewingApplication.status)}
                    </span>
                  </div>
                  {viewingApplication.reviewerName && (
                    <>
                      <div>
                        <p className="text-sm text-gray-600">审核人</p>
                        <p className="font-medium">{viewingApplication.reviewerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">审核日期</p>
                        <p className="font-medium">{viewingApplication.reviewDate}</p>
                      </div>
                    </>
                  )}
                  {viewingApplication.reviewComment && (
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">审核意见</p>
                      <p className="font-medium bg-gray-50 p-3 rounded-md">{viewingApplication.reviewComment}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 所需文件 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">所需文件</h3>
                <div className="space-y-3">
                  {viewingApplication.requiredDocuments.map((docType, index) => {
                    const uploadedDoc = viewingApplication.uploadedDocuments.find(doc => doc.type === docType);
                    return (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                        <div className="flex items-center">
                          <FileText size={18} className="mr-2 text-gray-500" />
                          <span className="font-medium">{docType}</span>
                        </div>
                        {uploadedDoc ? (
                          <div className="flex items-center gap-2">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getDocumentStatusBadgeClass(uploadedDoc.status)}`}>
                              {getDocumentStatusText(uploadedDoc.status)}
                            </span>
                            <a
                              href={uploadedDoc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800"
                            >
                              查看
                            </a>
                          </div>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                            未上传
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 缺失文件 */}
              {viewingApplication.missingDocuments.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">缺失文件</h3>
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-800">
                      以下文件尚未上传：
                    </p>
                    <ul className="list-disc list-inside mt-2 text-sm text-red-700">
                      {viewingApplication.missingDocuments.map((doc, index) => (
                        <li key={index}>{doc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowDetailModal(false)}
                >
                  关闭
                </button>
                {viewingApplication.status === 'pending' && (
                  <>
                    <button
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                      onClick={() => {
                        setShowDetailModal(false);
                        handleReviewApplication(viewingApplication, 'approve');
                      }}
                    >
                      通过
                    </button>
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                      onClick={() => {
                        setShowDetailModal(false);
                        handleReviewApplication(viewingApplication, 'reject');
                      }}
                    >
                      拒绝
                    </button>
                    <button
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      onClick={() => {
                        setShowDetailModal(false);
                        handleReviewApplication(viewingApplication, 'request_supplement');
                      }}
                    >
                      要求补充材料
                    </button>
                  </>
                )}
                {viewingApplication.status === 'supplemented' && (
                  <>
                    <button
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                      onClick={() => {
                        setShowDetailModal(false);
                        handleReviewApplication(viewingApplication, 'approve');
                      }}
                    >
                      通过
                    </button>
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                      onClick={() => {
                        setShowDetailModal(false);
                        handleReviewApplication(viewingApplication, 'reject');
                      }}
                    >
                      拒绝
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 审核模态框 */}
      {showReviewModal && reviewingApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                {reviewAction === 'approve' ? '通过申请' : reviewAction === 'reject' ? '拒绝申请' : '要求补充材料'}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setShowReviewModal(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="mb-4">
              <p className="text-gray-700 mb-2">
                企业名称: <span className="font-semibold">{reviewingApplication.companyName}</span>
              </p>
              <p className="text-gray-700 mb-4">
                统一社会信用代码: <span className="font-semibold">{reviewingApplication.unifiedSocialCreditCode}</span>
              </p>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                审核意见
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={reviewAction === 'approve' ? '请输入通过理由...' : reviewAction === 'reject' ? '请输入拒绝理由...' : '请说明需要补充的材料...'}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                onClick={() => setShowReviewModal(false)}
              >
                取消
              </button>
              <button
                className={`px-4 py-2 text-white rounded-md ${
                  reviewAction === 'approve' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : reviewAction === 'reject' 
                    ? 'bg-red-600 hover:bg-red-700' 
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
                onClick={handleSubmitReview}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default EnterpriseApproval;