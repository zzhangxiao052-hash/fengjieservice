import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye, Trash2, Users, Briefcase, Calendar, MapPin, DollarSign, Filter, ChevronDown, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface JobPosition {
  id: string;
  title: string;
  company: string;
  department: string;
  location: string;
  type: string; // 全职, 兼职, 实习
  experience: string;
  salary: string;
  education: string;
  description: string;
  requirements: string[];
  benefits: string[];
  status: 'active' | 'inactive' | 'closed';
  publishDate: string;
  deadline: string;
  viewCount: number;
  applicantCount: number;
  isHot?: boolean;
  isUrgent?: boolean;
}

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  education: string;
  skills: string[];
  resume: string;
  coverLetter: string;
  applicationDate: string;
  status: 'pending' | 'reviewing' | 'interview' | 'offered' | 'rejected' | 'hired';
  rating?: number;
  notes?: string;
}

const TalentRecruitment: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'positions' | 'applicants'>('positions');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showPositionModal, setShowPositionModal] = useState(false);
  const [showApplicantModal, setShowApplicantModal] = useState(false);
  const [editingPosition, setEditingPosition] = useState<JobPosition | null>(null);
  const [viewingApplicant, setViewingApplicant] = useState<Applicant | null>(null);

  // 模拟职位数据
  const [positions, setPositions] = useState<JobPosition[]>([
    {
      id: '1',
      title: '高级软件工程师',
      company: '智慧科技有限公司',
      department: '技术研发部',
      location: '重庆市奉节县',
      type: '全职',
      experience: '5-10年',
      salary: '15K-25K',
      education: '本科',
      description: '负责公司核心产品架构设计和技术攻关，带领团队完成产品开发。',
      requirements: ['精通Java/Python/Go至少一种语言', '有分布式系统设计经验', '熟悉微服务架构'],
      benefits: ['五险一金', '带薪年假', '定期体检', '股票期权'],
      status: 'active',
      publishDate: '2023-11-01',
      deadline: '2023-12-31',
      viewCount: 328,
      applicantCount: 45,
      isHot: true,
      isUrgent: false
    },
    {
      id: '2',
      title: '市场营销经理',
      company: '创新产业发展有限公司',
      department: '市场部',
      location: '重庆市奉节县',
      type: '全职',
      experience: '3-5年',
      salary: '10K-18K',
      education: '本科',
      description: '负责公司产品市场推广策略制定和执行，提升品牌知名度和市场份额。',
      requirements: ['市场营销相关专业', '有B2B市场营销经验', '熟悉数字营销工具'],
      benefits: ['五险一金', '带薪年假', '绩效奖金', '培训机会'],
      status: 'active',
      publishDate: '2023-11-05',
      deadline: '2023-12-15',
      viewCount: 256,
      applicantCount: 32,
      isHot: false,
      isUrgent: true
    },
    {
      id: '3',
      title: 'UI/UX设计师',
      company: '数字创意工作室',
      department: '设计部',
      location: '重庆市奉节县',
      type: '全职',
      experience: '2-4年',
      salary: '8K-15K',
      education: '本科',
      description: '负责产品界面设计和用户体验优化，创造美观易用的产品界面。',
      requirements: ['精通Figma/Sketch等设计工具', '有移动端设计经验', '了解前端开发技术'],
      benefits: ['五险一金', '弹性工作', '创意氛围', '学习基金'],
      status: 'active',
      publishDate: '2023-11-10',
      deadline: '2023-12-20',
      viewCount: 189,
      applicantCount: 28,
      isHot: false,
      isUrgent: false
    }
  ]);

  // 模拟应聘者数据
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: '1',
      name: '张明',
      email: 'zhangming@example.com',
      phone: '138****5678',
      position: '高级软件工程师',
      experience: '6年',
      education: '本科',
      skills: ['Java', 'Spring Boot', '微服务', 'MySQL', 'Redis'],
      resume: '张明_高级软件工程师_简历.pdf',
      coverLetter: '我对贵公司的高级软件工程师职位非常感兴趣...',
      applicationDate: '2023-11-15',
      status: 'reviewing',
      rating: 4,
      notes: '技术能力突出，有大型项目经验'
    },
    {
      id: '2',
      name: '李婷',
      email: 'liting@example.com',
      phone: '139****1234',
      position: '市场营销经理',
      experience: '4年',
      education: '硕士',
      skills: ['市场策划', '品牌推广', '数字营销', '数据分析'],
      resume: '李婷_市场营销经理_简历.pdf',
      coverLetter: '我拥有丰富的市场营销经验，曾成功策划多个营销活动...',
      applicationDate: '2023-11-18',
      status: 'interview',
      rating: 5,
      notes: '沟通能力强，有创新思维，已安排面试'
    },
    {
      id: '3',
      name: '王强',
      email: 'wangqiang@example.com',
      phone: '137****9876',
      position: 'UI/UX设计师',
      experience: '3年',
      education: '本科',
      skills: ['Figma', 'Sketch', 'Photoshop', '交互设计', '用户研究'],
      resume: '王强_UIUX设计师_简历.pdf',
      coverLetter: '我热爱设计，擅长将复杂的需求转化为简洁美观的界面...',
      applicationDate: '2023-11-20',
      status: 'pending',
      rating: 0,
      notes: '作品集优秀，待进一步评估'
    }
  ]);

  // 过滤职位列表
  const filteredPositions = positions.filter(position => {
    const matchesSearch = position.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         position.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         position.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || position.status === filterStatus;
    const matchesType = filterType === 'all' || position.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // 过滤应聘者列表
  const filteredApplicants = applicants.filter(applicant => {
    const matchesSearch = applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         applicant.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || applicant.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // 删除职位
  const handleDeletePosition = (id: string) => {
    if (confirm('确定要删除这个职位吗？')) {
      setPositions(positions.filter(position => position.id !== id));
    }
  };

  // 切换职位状态
  const handleTogglePositionStatus = (id: string) => {
    setPositions(positions.map(position => 
      position.id === id 
        ? { ...position, status: position.status === 'active' ? 'inactive' : 'active' }
        : position
    ));
  };

  // 更新应聘者状态
  const handleUpdateApplicantStatus = (id: string, status: Applicant['status']) => {
    setApplicants(applicants.map(applicant => 
      applicant.id === id ? { ...applicant, status } : applicant
    ));
  };

  // 保存职位
  const handleSavePosition = (positionData: Partial<JobPosition>) => {
    if (editingPosition) {
      // 编辑现有职位
      setPositions(positions.map(position => 
        position.id === editingPosition.id 
          ? { ...position, ...positionData }
          : position
      ));
    } else {
      // 添加新职位
      const newPosition: JobPosition = {
        id: Date.now().toString(),
        title: positionData.title || '',
        company: positionData.company || '',
        department: positionData.department || '',
        location: positionData.location || '',
        type: positionData.type || '全职',
        experience: positionData.experience || '',
        salary: positionData.salary || '',
        education: positionData.education || '',
        description: positionData.description || '',
        requirements: positionData.requirements || [],
        benefits: positionData.benefits || [],
        status: 'active',
        publishDate: new Date().toISOString().split('T')[0],
        deadline: positionData.deadline || '',
        viewCount: 0,
        applicantCount: 0,
        isHot: false,
        isUrgent: false
      };
      setPositions([...positions, newPosition]);
    }
    setShowPositionModal(false);
    setEditingPosition(null);
  };

  // 获取状态标签样式
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewing':
        return 'bg-blue-100 text-blue-800';
      case 'interview':
        return 'bg-purple-100 text-purple-800';
      case 'offered':
        return 'bg-indigo-100 text-indigo-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '招聘中';
      case 'inactive':
        return '已暂停';
      case 'closed':
        return '已关闭';
      case 'pending':
        return '待处理';
      case 'reviewing':
        return '审核中';
      case 'interview':
        return '面试中';
      case 'offered':
        return '已发offer';
      case 'rejected':
        return '已拒绝';
      case 'hired':
        return '已录用';
      default:
        return status;
    }
  };

  // 获取星级评分
  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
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
        <h1 className="text-3xl font-bold text-gray-800">人才招聘管理</h1>
        <Button onClick={() => {
          setEditingPosition(null);
          setShowPositionModal(true);
        }} className="flex items-center gap-2">
          <Plus size={18} />
          发布新职位
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">招聘中职位</p>
                <p className="text-2xl font-bold text-gray-900">{positions.filter(p => p.status === 'active').length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总应聘人数</p>
                <p className="text-2xl font-bold text-gray-900">{applicants.length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">面试中</p>
                <p className="text-2xl font-bold text-gray-900">{applicants.filter(a => a.status === 'interview').length}</p>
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
                <p className="text-sm font-medium text-gray-600">已录用</p>
                <p className="text-2xl font-bold text-gray-900">{applicants.filter(a => a.status === 'hired').length}</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-full">
                <Check className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 选项卡 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'positions'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('positions')}
        >
          职位管理
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === 'applicants'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('applicants')}
        >
          应聘者管理
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={activeTab === 'positions' ? '搜索职位名称、公司或部门...' : '搜索应聘者姓名、职位或邮箱...'}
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
                    {activeTab === 'positions' ? '职位状态' : '应聘者状态'}
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">全部</option>
                    {activeTab === 'positions' ? (
                      <>
                        <option value="active">招聘中</option>
                        <option value="inactive">已暂停</option>
                        <option value="closed">已关闭</option>
                      </>
                    ) : (
                      <>
                        <option value="pending">待处理</option>
                        <option value="reviewing">审核中</option>
                        <option value="interview">面试中</option>
                        <option value="offered">已发offer</option>
                        <option value="rejected">已拒绝</option>
                        <option value="hired">已录用</option>
                      </>
                    )}
                  </select>
                </div>
                {activeTab === 'positions' && (
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">职位类型</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                    >
                      <option value="all">全部</option>
                      <option value="全职">全职</option>
                      <option value="兼职">兼职</option>
                      <option value="实习">实习</option>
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
      </div>

      {/* 职位列表 */}
      {activeTab === 'positions' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    职位信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    公司/部门
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    薪资/经验
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    发布/截止
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    数据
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
                {filteredPositions.length > 0 ? (
                  filteredPositions.map((position) => (
                    <tr key={position.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div>
                            <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                              {position.title}
                              {position.isHot && <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">热门</span>}
                              {position.isUrgent && <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full">急聘</span>}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-1">
                              <MapPin size={14} />
                              {position.location} · {position.type}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{position.company}</div>
                        <div className="text-sm text-gray-500">{position.department}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center gap-1">
                          <DollarSign size={14} />
                          {position.salary}
                        </div>
                        <div className="text-sm text-gray-500">{position.experience}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{position.publishDate}</div>
                        <div className="text-sm text-gray-500">截止: {position.deadline}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">浏览: {position.viewCount}</div>
                        <div className="text-sm text-gray-500">应聘: {position.applicantCount}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(position.status)}`}>
                          {getStatusText(position.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => {
                            setEditingPosition(position);
                            setShowPositionModal(true);
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="text-green-600 hover:text-green-900 mr-3"
                          onClick={() => handleTogglePositionStatus(position.id)}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900"
                          onClick={() => handleDeletePosition(position.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的职位
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 应聘者列表 */}
      {activeTab === 'applicants' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    应聘者信息
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    申请职位
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    经验/学历
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    申请日期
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
                {filteredApplicants.length > 0 ? (
                  filteredApplicants.map((applicant) => (
                    <tr key={applicant.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-gray-600 font-medium">
                              {applicant.name.charAt(0)}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{applicant.name}</div>
                            <div className="text-sm text-gray-500">{applicant.email}</div>
                            <div className="text-sm text-gray-500">{applicant.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{applicant.position}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{applicant.experience}</div>
                        <div className="text-sm text-gray-500">{applicant.education}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {applicant.applicationDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {applicant.rating > 0 ? renderRating(applicant.rating) : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(applicant.status)}`}>
                          {getStatusText(applicant.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          onClick={() => {
                            setViewingApplicant(applicant);
                            setShowApplicantModal(true);
                          }}
                        >
                          <Eye size={16} />
                        </button>
                        <div className="relative inline-block">
                          <select
                            className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={applicant.status}
                            onChange={(e) => handleUpdateApplicantStatus(applicant.id, e.target.value as Applicant['status'])}
                          >
                            <option value="pending">待处理</option>
                            <option value="reviewing">审核中</option>
                            <option value="interview">面试中</option>
                            <option value="offered">已发offer</option>
                            <option value="rejected">已拒绝</option>
                            <option value="hired">已录用</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                      没有找到匹配的应聘者
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 职位编辑/添加模态框 */}
      {showPositionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                {editingPosition ? '编辑职位' : '添加新职位'}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setShowPositionModal(false);
                  setEditingPosition(null);
                }}
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">职位名称</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.title}
                    id="positionTitle"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">公司名称</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.company}
                    id="companyName"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">部门</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.department}
                    id="department"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">工作地点</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.location}
                    id="location"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">职位类型</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.type || '全职'}
                    id="positionType"
                  >
                    <option value="全职">全职</option>
                    <option value="兼职">兼职</option>
                    <option value="实习">实习</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">工作经验</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.experience}
                    id="experience"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">薪资范围</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.salary}
                    id="salary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">学历要求</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue={editingPosition?.education}
                    id="education"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">职位描述</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingPosition?.description}
                  id="description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">职位要求（每行一个）</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingPosition?.requirements.join('\n')}
                  id="requirements"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">福利待遇（每行一个）</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingPosition?.benefits.join('\n')}
                  id="benefits"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">截止日期</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue={editingPosition?.deadline}
                  id="deadline"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setShowPositionModal(false);
                    setEditingPosition(null);
                  }}
                >
                  取消
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    const positionData = {
                      title: (document.getElementById('positionTitle') as HTMLInputElement).value,
                      company: (document.getElementById('companyName') as HTMLInputElement).value,
                      department: (document.getElementById('department') as HTMLInputElement).value,
                      location: (document.getElementById('location') as HTMLInputElement).value,
                      type: (document.getElementById('positionType') as HTMLSelectElement).value,
                      experience: (document.getElementById('experience') as HTMLInputElement).value,
                      salary: (document.getElementById('salary') as HTMLInputElement).value,
                      education: (document.getElementById('education') as HTMLInputElement).value,
                      description: (document.getElementById('description') as HTMLTextAreaElement).value,
                      requirements: (document.getElementById('requirements') as HTMLTextAreaElement).value.split('\n').filter(r => r.trim()),
                      benefits: (document.getElementById('benefits') as HTMLTextAreaElement).value.split('\n').filter(b => b.trim()),
                      deadline: (document.getElementById('deadline') as HTMLInputElement).value,
                    };
                    handleSavePosition(positionData);
                  }}
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 应聘者详情模态框 */}
      {showApplicantModal && viewingApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">应聘者详情</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setShowApplicantModal(false);
                  setViewingApplicant(null);
                }}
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
                    <p className="text-sm text-gray-600">姓名</p>
                    <p className="font-medium">{viewingApplicant.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">邮箱</p>
                    <p className="font-medium">{viewingApplicant.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">电话</p>
                    <p className="font-medium">{viewingApplicant.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">申请职位</p>
                    <p className="font-medium">{viewingApplicant.position}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">工作经验</p>
                    <p className="font-medium">{viewingApplicant.experience}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">学历</p>
                    <p className="font-medium">{viewingApplicant.education}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">申请日期</p>
                    <p className="font-medium">{viewingApplicant.applicationDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">当前状态</p>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(viewingApplicant.status)}`}>
                      {getStatusText(viewingApplicant.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 技能 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">技能</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingApplicant.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 求职信 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">求职信</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                  {viewingApplicant.coverLetter}
                </p>
              </div>

              {/* 简历 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">简历</h3>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-md">
                  <div className="p-2 bg-blue-100 rounded">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">{viewingApplicant.resume}</p>
                    <button className="text-blue-600 hover:text-blue-800 text-sm">下载简历</button>
                  </div>
                </div>
              </div>

              {/* 评分和备注 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">评分和备注</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">评分</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`w-8 h-8 ${star <= (viewingApplicant.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                          onClick={() => {
                            setApplicants(applicants.map(applicant => 
                              applicant.id === viewingApplicant.id 
                                ? { ...applicant, rating: star }
                                : applicant
                            ));
                            setViewingApplicant({ ...viewingApplicant, rating: star });
                          }}
                        >
                          <svg viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      defaultValue={viewingApplicant.notes}
                      onChange={(e) => {
                        setViewingApplicant({ ...viewingApplicant, notes: e.target.value });
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setShowApplicantModal(false);
                    setViewingApplicant(null);
                  }}
                >
                  关闭
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={() => {
                    // 保存评分和备注
                    setApplicants(applicants.map(applicant => 
                      applicant.id === viewingApplicant.id 
                        ? { ...applicant, rating: viewingApplicant.rating, notes: viewingApplicant.notes }
                        : applicant
                    ));
                    setShowApplicantModal(false);
                    setViewingApplicant(null);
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

export default TalentRecruitment;