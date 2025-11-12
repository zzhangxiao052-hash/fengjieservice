import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  Trash2,
  TrendingUp,
  BarChart3,
  Activity,
  UserCheck
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  startDate: string;
  endDate: string;
  progress: number;
  participants: number;
  budget: number;
  budgetUsed: number;
  manager: string;
  createdAt: string;
}

interface CollaborationRequest {
  id: string;
  title: string;
  description: string;
  requester: string;
  requesterCompany: string;
  targetCompany: string;
  type: 'resource_sharing' | 'joint_production' | 'technology_exchange' | 'supply_chain';
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  priority: 'low' | 'medium' | 'high';
  submittedDate: string;
  deadline: string;
  estimatedValue: number;
  documents: string[];
  messages: number;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  skills: string[];
  availability: 'available' | 'busy' | 'unavailable';
  currentProjects: number;
  rating: number;
  completedProjects: number;
}

const ProductionCollaboration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'requests' | 'teams' | 'analytics'>('projects');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<CollaborationRequest | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: '智能生产线升级项目',
      description: '对现有生产线进行智能化改造，提高生产效率和产品质量',
      status: 'in_progress',
      priority: 'high',
      startDate: '2023-10-01',
      endDate: '2024-03-31',
      progress: 65,
      participants: 12,
      budget: 5000000,
      budgetUsed: 3200000,
      manager: '张经理',
      createdAt: '2023-09-15'
    },
    {
      id: '2',
      name: '供应链协同优化',
      description: '优化供应链各环节，降低库存成本，提高响应速度',
      status: 'planning',
      priority: 'medium',
      startDate: '2024-02-01',
      endDate: '2024-08-31',
      progress: 15,
      participants: 8,
      budget: 3000000,
      budgetUsed: 450000,
      manager: '李经理',
      createdAt: '2023-12-10'
    },
    {
      id: '3',
      name: '新产品联合研发',
      description: '与合作伙伴共同研发新一代智能产品，共享研发成果',
      status: 'completed',
      priority: 'high',
      startDate: '2023-05-01',
      endDate: '2023-12-31',
      progress: 100,
      participants: 15,
      budget: 8000000,
      budgetUsed: 7850000,
      manager: '王经理',
      createdAt: '2023-04-15'
    }
  ]);
  
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([
    {
      id: '1',
      title: '精密零件加工协作',
      description: '需要精密零件加工能力，月需求量约5000件',
      requester: '赵工程师',
      requesterCompany: '智能制造有限公司',
      targetCompany: '精密加工厂',
      type: 'joint_production',
      status: 'pending',
      priority: 'high',
      submittedDate: '2024-01-15',
      deadline: '2024-02-15',
      estimatedValue: 1200000,
      documents: ['需求规格书.pdf', '技术参数.xlsx'],
      messages: 3
    },
    {
      id: '2',
      title: '生产设备共享',
      description: '短期共享大型冲压设备，预计使用2周',
      requester: '钱厂长',
      requesterCompany: '汽车零部件制造厂',
      targetCompany: '重型设备制造公司',
      type: 'resource_sharing',
      status: 'approved',
      priority: 'medium',
      submittedDate: '2024-01-10',
      deadline: '2024-01-30',
      estimatedValue: 300000,
      documents: ['设备需求.docx'],
      messages: 5
    },
    {
      id: '3',
      title: '技术交流与培训',
      description: '请求技术专家进行自动化生产线操作培训',
      requester: '孙主管',
      requesterCompany: '新兴科技企业',
      targetCompany: '自动化技术公司',
      type: 'technology_exchange',
      status: 'completed',
      priority: 'low',
      submittedDate: '2023-12-20',
      deadline: '2024-01-20',
      estimatedValue: 150000,
      documents: ['培训需求.pdf'],
      messages: 8
    }
  ]);
  
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: '张工程师',
      role: '项目经理',
      company: '智能制造有限公司',
      avatar: '/avatars/zhang.jpg',
      skills: ['项目管理', '生产流程优化', '团队协作'],
      availability: 'available',
      currentProjects: 2,
      rating: 4.8,
      completedProjects: 12
    },
    {
      id: '2',
      name: '李设计师',
      role: '产品设计师',
      company: '创新设计工作室',
      avatar: '/avatars/li.jpg',
      skills: ['产品设计', 'CAD', '用户体验'],
      availability: 'busy',
      currentProjects: 3,
      rating: 4.6,
      completedProjects: 8
    },
    {
      id: '3',
      name: '王技术员',
      role: '自动化工程师',
      company: '自动化技术公司',
      avatar: '/avatars/wang.jpg',
      skills: ['PLC编程', '机器人技术', '系统集成'],
      availability: 'available',
      currentProjects: 1,
      rating: 4.9,
      completedProjects: 15
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
      case 'approved':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'resource_sharing':
        return '资源共享';
      case 'joint_production':
        return '联合生产';
      case 'technology_exchange':
        return '技术交流';
      case 'supply_chain':
        return '供应链合作';
      default:
        return type;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800';
      case 'unavailable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || project.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const filteredRequests = collaborationRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || request.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">生产协作管理</h1>
          <p className="text-gray-600">管理协作项目、处理协作请求、分配团队资源</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'projects'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  协作项目
                </div>
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'requests'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  协作请求
                </div>
              </button>
              <button
                onClick={() => setActiveTab('teams')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'teams'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <UserCheck className="h-5 w-5 mr-2" />
                  团队成员
                </div>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  数据分析
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'projects' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 sm:mb-0">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="搜索项目..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                      >
                        <option value="all">所有状态</option>
                        <option value="planning">规划中</option>
                        <option value="in_progress">进行中</option>
                        <option value="completed">已完成</option>
                        <option value="cancelled">已取消</option>
                      </select>
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                      >
                        <option value="all">所有优先级</option>
                        <option value="high">高</option>
                        <option value="medium">中</option>
                        <option value="low">低</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowProjectModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    新建项目
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      whileHover={{ y: -5 }}
                      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-medium text-gray-900 truncate">{project.name}</h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(project.priority)}`}>
                            {project.priority === 'high' ? '高' : project.priority === 'medium' ? '中' : '低'}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-500 mb-1">
                            <span>进度</span>
                            <span>{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">状态</span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                              {project.status === 'planning' ? '规划中' : 
                               project.status === 'in_progress' ? '进行中' : 
                               project.status === 'completed' ? '已完成' : '已取消'}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">项目经理</span>
                            <span className="text-gray-900">{project.manager}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">参与人数</span>
                            <span className="text-gray-900">{project.participants}人</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">预算使用</span>
                            <span className="text-gray-900">{(project.budgetUsed / project.budget * 100).toFixed(0)}%</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            查看详情
                          </button>
                          <div className="flex space-x-2">
                            <button className="text-gray-400 hover:text-blue-600">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 sm:mb-0">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="搜索请求..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                      >
                        <option value="all">所有状态</option>
                        <option value="pending">待处理</option>
                        <option value="approved">已批准</option>
                        <option value="rejected">已拒绝</option>
                        <option value="completed">已完成</option>
                      </select>
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                      >
                        <option value="all">所有优先级</option>
                        <option value="high">高</option>
                        <option value="medium">中</option>
                        <option value="low">低</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowRequestModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    新建请求
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          请求信息
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          类型
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          优先级
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          状态
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          截止日期
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          预估价值
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredRequests.map((request) => (
                        <tr key={request.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{request.title}</div>
                              <div className="text-sm text-gray-500">{request.requesterCompany} → {request.targetCompany}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                              {getTypeLabel(request.type)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(request.priority)}`}>
                              {request.priority === 'high' ? '高' : request.priority === 'medium' ? '中' : '低'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(request.status)}`}>
                              {request.status === 'pending' ? '待处理' : 
                               request.status === 'approved' ? '已批准' : 
                               request.status === 'rejected' ? '已拒绝' : '已完成'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {request.deadline}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ¥{request.estimatedValue.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => setSelectedRequest(request)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {request.messages > 0 && (
                                <div className="relative">
                                  <MessageSquare className="h-4 w-4 text-gray-400" />
                                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                    {request.messages}
                                  </span>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'teams' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="搜索团队成员..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => setShowTeamModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    添加成员
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {teamMembers
                    .filter(member => 
                      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      member.company.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((member) => (
                    <motion.div
                      key={member.id}
                      whileHover={{ y: -5 }}
                      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="p-6">
                        <div className="flex items-center mb-4">
                          <img
                            className="h-12 w-12 rounded-full"
                            src={member.avatar}
                            alt={member.name}
                          />
                          <div className="ml-4">
                            <h3 className="text-lg font-medium text-gray-900">{member.name}</h3>
                            <p className="text-sm text-gray-500">{member.role}</p>
                          </div>
                        </div>
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 mb-2">{member.company}</p>
                          <div className="flex flex-wrap gap-1">
                            {member.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">可用状态</span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAvailabilityColor(member.availability)}`}>
                              {member.availability === 'available' ? '可用' : 
                               member.availability === 'busy' ? '忙碌' : '不可用'}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">当前项目</span>
                            <span className="text-gray-900">{member.currentProjects}个</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">已完成项目</span>
                            <span className="text-gray-900">{member.completedProjects}个</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">评分</span>
                            <div className="flex items-center">
                              <span className="text-gray-900 mr-1">{member.rating}</span>
                              <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <button className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800">
                            <Eye className="h-4 w-4 mr-1" />
                            查看详情
                          </button>
                          <div className="flex space-x-2">
                            <button className="text-gray-400 hover:text-blue-600">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                        <Briefcase className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            活跃项目
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {projects.filter(p => p.status === 'in_progress').length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-green-100 rounded-lg p-3">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            已完成项目
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {projects.filter(p => p.status === 'completed').length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
                        <Clock className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            待处理请求
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {collaborationRequests.filter(r => r.status === 'pending').length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-purple-100 rounded-lg p-3">
                        <Users className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">
                            团队成员
                          </dt>
                          <dd className="text-lg font-medium text-gray-900">
                            {teamMembers.length}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">项目状态分布</h3>
                    <div className="space-y-4">
                      {['planning', 'in_progress', 'completed', 'cancelled'].map((status) => {
                        const count = projects.filter(p => p.status === status).length;
                        const percentage = projects.length > 0 ? (count / projects.length * 100).toFixed(0) : 0;
                        
                        return (
                          <div key={status} className="flex items-center">
                            <div className="w-24 text-sm text-gray-500">
                              {status === 'planning' ? '规划中' : 
                               status === 'in_progress' ? '进行中' : 
                               status === 'completed' ? '已完成' : '已取消'}
                            </div>
                            <div className="flex-1 mx-4">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    status === 'planning' ? 'bg-yellow-500' :
                                    status === 'in_progress' ? 'bg-blue-500' :
                                    status === 'completed' ? 'bg-green-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <div className="w-12 text-right text-sm text-gray-900">{count}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">协作请求类型分布</h3>
                    <div className="space-y-4">
                      {['resource_sharing', 'joint_production', 'technology_exchange', 'supply_chain'].map((type) => {
                        const count = collaborationRequests.filter(r => r.type === type).length;
                        const percentage = collaborationRequests.length > 0 ? (count / collaborationRequests.length * 100).toFixed(0) : 0;
                        
                        return (
                          <div key={type} className="flex items-center">
                            <div className="w-24 text-sm text-gray-500 truncate">
                              {getTypeLabel(type)}
                            </div>
                            <div className="flex-1 mx-4">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-purple-500 h-2 rounded-full"
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <div className="w-12 text-right text-sm text-gray-900">{count}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 项目详情模态框 */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="w-full">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                        {selectedProject.name}
                      </h3>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500 mb-4">{selectedProject.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-900 mb-2">项目信息</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">项目ID</span>
                                <span className="text-gray-900">{selectedProject.id}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">项目经理</span>
                                <span className="text-gray-900">{selectedProject.manager}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">优先级</span>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(selectedProject.priority)}`}>
                                  {selectedProject.priority === 'high' ? '高' : selectedProject.priority === 'medium' ? '中' : '低'}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">状态</span>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedProject.status)}`}>
                                  {selectedProject.status === 'planning' ? '规划中' : 
                                   selectedProject.status === 'in_progress' ? '进行中' : 
                                   selectedProject.status === 'completed' ? '已完成' : '已取消'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-900 mb-2">时间与预算</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">开始日期</span>
                                <span className="text-gray-900">{selectedProject.startDate}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">结束日期</span>
                                <span className="text-gray-900">{selectedProject.endDate}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">总预算</span>
                                <span className="text-gray-900">¥{selectedProject.budget.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">已使用</span>
                                <span className="text-gray-900">¥{selectedProject.budgetUsed.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">项目进度</h4>
                          <div className="mb-2">
                            <div className="flex justify-between text-sm text-gray-500 mb-1">
                              <span>完成进度</span>
                              <span>{selectedProject.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${selectedProject.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">{selectedProject.participants}</div>
                              <div className="text-sm text-gray-500">参与人数</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">{(selectedProject.budgetUsed / selectedProject.budget * 100).toFixed(0)}%</div>
                              <div className="text-sm text-gray-500">预算使用率</div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">团队成员</h4>
                          <div className="flex -space-x-2 overflow-hidden">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <img
                                key={i}
                                className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                                src={`https://randomuser.me/api/portraits/men/${i}.jpg`}
                                alt={`团队成员${i}`}
                              />
                            ))}
                            {selectedProject.participants > 5 && (
                              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 ring-2 ring-white text-xs font-medium text-gray-600">
                                +{selectedProject.participants - 5}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="button"
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                      onClick={() => setSelectedProject(null)}
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 协作请求详情模态框 */}
      <AnimatePresence>
        {selectedRequest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="w-full">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                        {selectedRequest.title}
                      </h3>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500 mb-4">{selectedRequest.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-900 mb-2">请求信息</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">请求ID</span>
                                <span className="text-gray-900">{selectedRequest.id}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">请求方</span>
                                <span className="text-gray-900">{selectedRequest.requesterCompany}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">目标方</span>
                                <span className="text-gray-900">{selectedRequest.targetCompany}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">请求人</span>
                                <span className="text-gray-900">{selectedRequest.requester}</span>
                              </div>
                            </div>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-900 mb-2">状态与优先级</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">协作类型</span>
                                <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                  {getTypeLabel(selectedRequest.type)}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">优先级</span>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(selectedRequest.priority)}`}>
                                  {selectedRequest.priority === 'high' ? '高' : selectedRequest.priority === 'medium' ? '中' : '低'}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">状态</span>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedRequest.status)}`}>
                                  {selectedRequest.status === 'pending' ? '待处理' : 
                                   selectedRequest.status === 'approved' ? '已批准' : 
                                   selectedRequest.status === 'rejected' ? '已拒绝' : '已完成'}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">未读消息</span>
                                <span className="text-gray-900">{selectedRequest.messages}条</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">时间与价值</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">{selectedRequest.submittedDate}</div>
                              <div className="text-sm text-gray-500">提交日期</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">{selectedRequest.deadline}</div>
                              <div className="text-sm text-gray-500">截止日期</div>
                            </div>
                          </div>
                          <div className="mt-4 text-center">
                            <div className="text-2xl font-bold text-gray-900">¥{selectedRequest.estimatedValue.toLocaleString()}</div>
                            <div className="text-sm text-gray-500">预估价值</div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">相关文档</h4>
                          <div className="space-y-2">
                            {selectedRequest.documents.map((doc, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                                <div className="flex items-center">
                                  <FileText className="h-4 w-4 text-gray-400 mr-2" />
                                  <span className="text-sm text-gray-900">{doc}</span>
                                </div>
                                <button className="text-blue-600 hover:text-blue-800 text-sm">
                                  下载
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="button"
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                      onClick={() => setSelectedRequest(null)}
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductionCollaboration;