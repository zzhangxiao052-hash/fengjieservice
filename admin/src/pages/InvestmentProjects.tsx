import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Building, Edit, Save, X, Plus, Trash2, Eye, EyeOff, Calendar, User, Search, Filter, MapPin, DollarSign, TrendingUp, Users } from 'lucide-react'

interface InvestmentProject {
  id: string
  title: string
  description: string
  industry: string
  investmentAmount: string
  expectedReturn: string
  location: string
  area: string
  contactPerson: string
  contactPhone: string
  publishDate: string
  expiryDate: string
  isPublished: boolean
  isFeatured: boolean
  views: number
  applications: number
  images: string[]
}

const InvestmentProjects: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [projects, setProjects] = useState<InvestmentProject[]>([
    {
      id: '1',
      title: '智能制造产业园项目',
      description: '项目位于园区东部，占地面积200亩，规划建设标准化厂房15万平方米，配套建设研发中心、展示中心、生活服务中心等设施。重点引进智能装备、机器人、工业自动化等高端制造企业，打造集研发、生产、展示、服务于一体的智能制造产业园区。\n\n项目优势：\n1. 地理位置优越，交通便利，紧邻高速公路出口。\n2. 基础设施完善，水、电、气、通讯等配套设施齐全。\n3. 政策支持力度大，享受园区招商引资优惠政策。\n4. 产业链完整，上下游企业集聚效应明显。\n\n合作方式：土地出让、厂房租赁、合资合作等多种模式。',
      industry: '智能制造',
      investmentAmount: '5亿元',
      expectedReturn: '15-20%',
      location: '园区东部',
      area: '200亩',
      contactPerson: '张经理',
      contactPhone: '13800138000',
      publishDate: '2023-10-15',
      expiryDate: '2024-12-31',
      isPublished: true,
      isFeatured: true,
      views: 1856,
      applications: 23,
      images: ['项目效果图1.jpg', '项目效果图2.jpg', '区位图.jpg']
    },
    {
      id: '2',
      title: '生物医药孵化基地项目',
      description: '项目位于园区南部，占地面积100亩，规划建设GMP标准厂房8万平方米，配套建设研发实验室、检测中心、动物实验中心等专业设施。重点引进生物医药、医疗器械、健康服务等产业项目，打造集研发、孵化、生产、服务于一体的生物医药产业基地。\n\n项目优势：\n1. 专业配套设施齐全，满足生物医药企业特殊需求。\n2. 技术支持平台完善，提供专业技术服务。\n3. 人才资源丰富，周边有多所高等院校和科研院所。\n4. 政策环境优越，享受生物医药产业专项扶持政策。\n\n合作方式：厂房租赁、技术合作、股权投资等多种模式。',
      industry: '生物医药',
      investmentAmount: '3亿元',
      expectedReturn: '18-25%',
      location: '园区南部',
      area: '100亩',
      contactPerson: '李主任',
      contactPhone: '13900139000',
      publishDate: '2023-10-20',
      expiryDate: '2024-12-31',
      isPublished: true,
      isFeatured: true,
      views: 1423,
      applications: 18,
      images: ['项目效果图1.jpg', '实验室效果图.jpg']
    },
    {
      id: '3',
      title: '新能源产业园项目',
      description: '项目位于园区西部，占地面积300亩，规划建设标准化厂房20万平方米，配套建设研发中心、测试中心、储能电站等设施。重点引进光伏、风电、储能、新能源汽车等新能源产业项目，打造集研发、生产、测试、应用于一体的新能源产业园区。\n\n项目优势：\n1. 资源条件优越，光照充足，风能资源丰富。\n2. 电网接入便利，周边有220kV变电站。\n3. 产业基础良好，已有多家新能源企业入驻。\n4. 政策支持有力，享受新能源产业专项扶持政策。\n\n合作方式：土地出让、厂房租赁、合资合作等多种模式。',
      industry: '新能源',
      investmentAmount: '8亿元',
      expectedReturn: '12-18%',
      location: '园区西部',
      area: '300亩',
      contactPerson: '王总监',
      contactPhone: '13700137000',
      publishDate: '2023-11-01',
      expiryDate: '2024-12-31',
      isPublished: true,
      isFeatured: false,
      views: 987,
      applications: 12,
      images: ['项目效果图1.jpg', '项目效果图2.jpg']
    },
    {
      id: '4',
      title: '现代物流园项目',
      description: '项目位于园区北部，占地面积150亩，规划建设现代化仓储设施10万平方米，配套建设分拨中心、冷链中心、信息服务大楼等设施。重点引进电商物流、冷链物流、智慧物流等现代物流企业，打造集仓储、分拨、配送、信息服务于一体的现代物流园区。\n\n项目优势：\n1. 交通便利，紧邻铁路货运站和高速公路出口。\n2. 设施先进，采用智能化仓储管理系统。\n3. 服务完善，提供一站式物流解决方案。\n4. 成本优势明显，运营成本低于周边地区。\n\n合作方式：土地出让、厂房租赁、合资合作等多种模式。',
      industry: '现代物流',
      investmentAmount: '4亿元',
      expectedReturn: '10-15%',
      location: '园区北部',
      area: '150亩',
      contactPerson: '赵经理',
      contactPhone: '13600136000',
      publishDate: '2023-11-05',
      expiryDate: '2024-12-31',
      isPublished: false,
      isFeatured: false,
      views: 0,
      applications: 0,
      images: ['项目效果图1.jpg', '仓储效果图.jpg']
    }
  ])

  const [editingProject, setEditingProject] = useState<InvestmentProject | null>(null)
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('全部')
  const [newProject, setNewProject] = useState<InvestmentProject>({
    id: '',
    title: '',
    description: '',
    industry: '智能制造',
    investmentAmount: '',
    expectedReturn: '',
    location: '',
    area: '',
    contactPerson: '',
    contactPhone: '',
    publishDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    isPublished: false,
    isFeatured: false,
    views: 0,
    applications: 0,
    images: []
  })

  const industries = ['全部', '智能制造', '生物医药', '新能源', '现代物流', '电子信息', '新材料', '其他']

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIndustry = selectedIndustry === '全部' || project.industry === selectedIndustry
    return matchesSearch && matchesIndustry
  })

  const handleSaveProject = () => {
    if (editingProject) {
      setProjects(projects.map(project => 
        project.id === editingProject.id ? editingProject : project
      ))
      setEditingProject(null)
    }
  }

  const handleCreateProject = () => {
    if (newProject.title && newProject.description) {
      const project = {
        ...newProject,
        id: Date.now().toString()
      }
      setProjects([...projects, project])
      setNewProject({
        id: '',
        title: '',
        description: '',
        industry: '智能制造',
        investmentAmount: '',
        expectedReturn: '',
        location: '',
        area: '',
        contactPerson: '',
        contactPhone: '',
        publishDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        isPublished: false,
        isFeatured: false,
        views: 0,
        applications: 0,
        images: []
      })
      setIsCreatingNew(false)
    }
  }

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(project => project.id !== id))
  }

  const handleTogglePublish = (id: string) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, isPublished: !project.isPublished } : project
    ))
  }

  const handleToggleFeatured = (id: string) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, isFeatured: !project.isFeatured } : project
    ))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">招商项目管理</h2>
        <div className="flex space-x-2">
          {isEditing ? (
            <Button onClick={() => setIsEditing(false)} variant="secondary">
              <X className="mr-2 h-4 w-4" />
              完成编辑
            </Button>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" />
              编辑模式
            </Button>
          )}
          <Button onClick={() => setIsCreatingNew(true)}>
            <Plus className="mr-2 h-4 w-4" />
            新建项目
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="搜索项目标题或描述..."
              className="admin-form-input w-full pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="text-gray-500 h-4 w-4" />
          <select
            className="admin-form-input"
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
          >
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
        </div>
      </div>

      {isCreatingNew && (
        <Card>
          <CardHeader>
            <CardTitle>新建招商项目</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目标题</label>
                <input
                  type="text"
                  className="admin-form-input w-full"
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目描述</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={8}
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">所属行业</label>
                  <select
                    className="admin-form-input w-full"
                    value={newProject.industry}
                    onChange={(e) => setNewProject({...newProject, industry: e.target.value})}
                  >
                    {industries.filter(industry => industry !== '全部').map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">投资金额</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.investmentAmount}
                    onChange={(e) => setNewProject({...newProject, investmentAmount: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">预期回报率</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.expectedReturn}
                    onChange={(e) => setNewProject({...newProject, expectedReturn: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">项目位置</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.location}
                    onChange={(e) => setNewProject({...newProject, location: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">占地面积</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.area}
                    onChange={(e) => setNewProject({...newProject, area: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.contactPerson}
                    onChange={(e) => setNewProject({...newProject, contactPerson: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProject.contactPhone}
                    onChange={(e) => setNewProject({...newProject, contactPhone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newProject.publishDate}
                    onChange={(e) => setNewProject({...newProject, publishDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newProject.expiryDate}
                    onChange={(e) => setNewProject({...newProject, expiryDate: e.target.value})}
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={newProject.isPublished}
                      onChange={(e) => setNewProject({...newProject, isPublished: e.target.checked})}
                    />
                    立即发布
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={newProject.isFeatured}
                      onChange={(e) => setNewProject({...newProject, isFeatured: e.target.checked})}
                    />
                    推荐项目
                  </label>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleCreateProject}>
                  <Save className="mr-2 h-4 w-4" />
                  创建项目
                </Button>
                <Button variant="secondary" onClick={() => setIsCreatingNew(false)}>
                  取消
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="overflow-hidden">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <Building className="h-12 w-12 text-gray-400" />
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    {project.isFeatured && (
                      <span className="admin-badge admin-badge-danger">推荐</span>
                    )}
                    {!project.isPublished && (
                      <span className="admin-badge admin-badge-warning">未发布</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                    <span className="flex items-center">
                      <MapPin className="mr-1 h-3 w-3" />
                      {project.location}
                    </span>
                    <span className="flex items-center">
                      <DollarSign className="mr-1 h-3 w-3" />
                      {project.investmentAmount}
                    </span>
                  </div>
                  <CardDescription className="flex items-center space-x-4">
                    <span className="admin-badge admin-badge-success">{project.industry}</span>
                    <span className="flex items-center">
                      <TrendingUp className="mr-1 h-3 w-3" />
                      {project.expectedReturn}
                    </span>
                  </CardDescription>
                </div>
                <div className="flex space-x-1">
                  {isEditing && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingProject(project)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleTogglePublish(project.id)}
                      >
                        {project.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleToggleFeatured(project.id)}
                      >
                        {project.isFeatured ? '取消推荐' : '推荐'}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-sm line-clamp-3 mb-4">{project.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <Users className="mr-1 h-3 w-3" />
                    {project.contactPerson}
                  </span>
                  <span>{project.contactPhone}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
                <span>浏览量: {project.views}</span>
                <span>申请数: {project.applications}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {editingProject && (
        <Card>
          <CardHeader>
            <CardTitle>编辑招商项目</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目标题</label>
                <input
                  type="text"
                  className="admin-form-input w-full"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目描述</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={8}
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">所属行业</label>
                  <select
                    className="admin-form-input w-full"
                    value={editingProject.industry}
                    onChange={(e) => setEditingProject({...editingProject, industry: e.target.value})}
                  >
                    {industries.filter(industry => industry !== '全部').map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">投资金额</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.investmentAmount}
                    onChange={(e) => setEditingProject({...editingProject, investmentAmount: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">预期回报率</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.expectedReturn}
                    onChange={(e) => setEditingProject({...editingProject, expectedReturn: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">项目位置</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.location}
                    onChange={(e) => setEditingProject({...editingProject, location: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">占地面积</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.area}
                    onChange={(e) => setEditingProject({...editingProject, area: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.contactPerson}
                    onChange={(e) => setEditingProject({...editingProject, contactPerson: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProject.contactPhone}
                    onChange={(e) => setEditingProject({...editingProject, contactPhone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={editingProject.publishDate}
                    onChange={(e) => setEditingProject({...editingProject, publishDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={editingProject.expiryDate}
                    onChange={(e) => setEditingProject({...editingProject, expiryDate: e.target.value})}
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={editingProject.isPublished}
                      onChange={(e) => setEditingProject({...editingProject, isPublished: e.target.checked})}
                    />
                    已发布
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={editingProject.isFeatured}
                      onChange={(e) => setEditingProject({...editingProject, isFeatured: e.target.checked})}
                    />
                    推荐项目
                  </label>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleSaveProject}>
                  <Save className="mr-2 h-4 w-4" />
                  保存
                </Button>
                <Button variant="secondary" onClick={() => setEditingProject(null)}>
                  取消
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
}

export default InvestmentProjects