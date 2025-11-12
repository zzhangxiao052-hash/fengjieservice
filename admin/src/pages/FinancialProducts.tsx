import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Edit, Save, X, Plus, Trash2, Eye, EyeOff, Calendar, User, Search, Filter, TrendingUp, Percent, DollarSign, Building, FileText, Users } from 'lucide-react'

interface FinancialProduct {
  id: string
  name: string
  provider: string
  type: string
  description: string
  interestRate: string
  loanAmount: string
  loanTerm: string
  applicationConditions: string
  requiredDocuments: string
  contactPerson: string
  contactPhone: string
  publishDate: string
  expiryDate: string
  isPublished: boolean
  isRecommended: boolean
  views: number
  applications: number
  approvalRate: string
}

const FinancialProducts: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [products, setProducts] = useState<FinancialProduct[]>([
    {
      id: '1',
      name: '园区企业发展贷',
      provider: '园区商业银行',
      type: '企业贷款',
      description: '专为园区内企业设计的发展性贷款产品，支持企业扩大生产、技术改造、市场拓展等经营活动。贷款额度灵活，审批流程简化，还款方式多样，为企业发展提供全方位金融支持。\n\n产品特点：\n1. 贷款额度高，最高可达5000万元。\n2. 审批速度快，最快3个工作日内完成审批。\n3. 担保方式灵活，可采用信用、抵押、保证等多种方式。\n4. 还款方式多样，支持等额本息、等额本金、按月付息到期还本等。\n\n适用对象：\n园区内注册并正常经营的企业，经营状况良好，信用记录良好，具有明确的贷款用途和可靠的还款来源。',
      interestRate: '4.35%-6.5%',
      loanAmount: '100万-5000万',
      loanTerm: '1-5年',
      applicationConditions: '1. 企业在园区内注册并正常经营满1年\n2. 年营业收入不低于500万元\n3. 企业信用记录良好，无重大不良信用记录\n4. 提供有效的担保措施\n5. 贷款用途符合国家产业政策和园区发展规划',
      requiredDocuments: '1. 企业营业执照、组织机构代码证、税务登记证\n2. 法定代表人身份证\n3. 近三年财务报表及最近一期财务报表\n4. 贷款用途证明材料\n5. 担保材料（如适用）',
      contactPerson: '王经理',
      contactPhone: '13800138001',
      publishDate: '2023-10-15',
      expiryDate: '2024-12-31',
      isPublished: true,
      isRecommended: true,
      views: 1856,
      applications: 42,
      approvalRate: '78%'
    },
    {
      id: '2',
      name: '科技创新基金',
      provider: '园区创业投资引导基金',
      type: '股权投资',
      description: '园区设立的科技创新基金，重点支持园区内具有核心技术、市场前景广阔的科技创新企业。通过股权投资方式，为企业提供资金支持，同时提供创业辅导、资源对接等增值服务。\n\n产品特点：\n1. 投资额度灵活，单笔投资100万-2000万元。\n2. 参与不控股，不干预企业日常经营。\n3. 提供全方位创业辅导和资源对接服务。\n4. 退出机制灵活，支持企业回购、股权转让等多种方式。\n\n投资方向：\n重点支持人工智能、生物医药、新材料、新能源、高端装备制造等领域的科技创新企业。',
      interestRate: '不适用',
      loanAmount: '100万-2000万',
      loanTerm: '3-7年',
      applicationConditions: '1. 企业在园区内注册并正常经营\n2. 具有核心技术或创新商业模式\n3. 市场前景广阔，具有高成长性\n4. 团队稳定，核心成员具有相关行业经验\n5. 已完成产品原型或初步市场验证',
      requiredDocuments: '1. 企业营业执照、组织机构代码证、税务登记证\n2. 商业计划书\n3. 核心技术证明材料\n4. 团队成员简历\n5. 财务预测及融资计划',
      contactPerson: '李总监',
      contactPhone: '13900139001',
      publishDate: '2023-10-20',
      expiryDate: '2024-12-31',
      isPublished: true,
      isRecommended: true,
      views: 1423,
      applications: 28,
      approvalRate: '65%'
    },
    {
      id: '3',
      name: '园区供应链金融',
      provider: '园区金融服务中心',
      type: '供应链金融',
      description: '基于园区内核心企业信用，为其上下游中小企业提供融资服务的金融产品。通过应收账款质押、订单融资、仓单质押等方式，解决中小企业融资难、融资贵问题。\n\n产品特点：\n1. 基于核心企业信用，降低中小企业融资门槛。\n2. 融资方式灵活，支持应收账款、订单、仓单等多种质押方式。\n3. 审批流程简化，最快1个工作日内放款。\n4. 利率优惠，低于市场平均水平。\n\n适用对象：\n园区内核心企业的上下游中小企业，与核心企业有稳定的业务往来，经营状况良好。',
      interestRate: '4.0%-5.8%',
      loanAmount: '50万-1000万',
      loanTerm: '3-12个月',
      applicationConditions: '1. 企业在园区内注册并正常经营\n2. 与园区内核心企业有稳定的业务往来\n3. 提供真实的应收账款、订单或仓单等质押物\n4. 企业信用记录良好\n5. 核心企业配合提供相关业务证明',
      requiredDocuments: '1. 企业营业执照、组织机构代码证、税务登记证\n2. 与核心企业的业务合同及履约证明\n3. 应收账款、订单或仓单等质押物证明\n4. 近一年财务报表\n5. 企业及实际控制人信用报告',
      contactPerson: '张经理',
      contactPhone: '13700137001',
      publishDate: '2023-11-01',
      expiryDate: '2024-12-31',
      isPublished: true,
      isRecommended: false,
      views: 987,
      applications: 19,
      approvalRate: '82%'
    },
    {
      id: '4',
      name: '知识产权质押贷',
      provider: '园区科技银行',
      type: '知识产权质押',
      description: '以企业的专利权、商标权、著作权等知识产权作为质押物，为企业提供融资服务的金融产品。帮助科技型中小企业将无形资产转化为资金支持，促进科技创新和成果转化。\n\n产品特点：\n1. 接受多种知识产权作为质押物，包括专利权、商标权、著作权等。\n2. 质押率灵活，最高可达知识产权评估价值的40%。\n3. 评估流程简化，认可园区知识产权评估中心的评估结果。\n4. 提供知识产权价值管理和增值服务。\n\n适用对象：\n拥有自主知识产权的科技型中小企业，知识产权权属清晰，无权利纠纷，具有较好的市场前景和盈利能力。',
      interestRate: '4.5%-6.2%',
      loanAmount: '50万-800万',
      loanTerm: '1-3年',
      applicationConditions: '1. 企业在园区内注册并正常经营\n2. 拥有自主知识产权，权属清晰\n3. 知识产权具有市场价值和变现能力\n4. 企业经营状况良好，具有还款能力\n5. 同意办理知识产权质押登记',
      requiredDocuments: '1. 企业营业执照、组织机构代码证、税务登记证\n2. 知识产权证书及权利证明\n3. 知识产权评估报告\n4. 近两年财务报表\n5. 知识产权质押申请书',
      contactPerson: '赵经理',
      contactPhone: '13600136001',
      publishDate: '2023-11-05',
      expiryDate: '2024-12-31',
      isPublished: false,
      isRecommended: false,
      views: 0,
      applications: 0,
      approvalRate: '0%'
    }
  ])

  const [editingProduct, setEditingProduct] = useState<FinancialProduct | null>(null)
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('全部')
  const [newProduct, setNewProduct] = useState<FinancialProduct>({
    id: '',
    name: '',
    provider: '',
    type: '企业贷款',
    description: '',
    interestRate: '',
    loanAmount: '',
    loanTerm: '',
    applicationConditions: '',
    requiredDocuments: '',
    contactPerson: '',
    contactPhone: '',
    publishDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    isPublished: false,
    isRecommended: false,
    views: 0,
    applications: 0,
    approvalRate: '0%'
  })

  const productTypes = ['全部', '企业贷款', '股权投资', '供应链金融', '知识产权质押', '融资租赁', '其他']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.provider.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === '全部' || product.type === selectedType
    return matchesSearch && matchesType
  })

  const handleSaveProduct = () => {
    if (editingProduct) {
      setProducts(products.map(product => 
        product.id === editingProduct.id ? editingProduct : product
      ))
      setEditingProduct(null)
    }
  }

  const handleCreateProduct = () => {
    if (newProduct.name && newProduct.provider && newProduct.description) {
      const product = {
        ...newProduct,
        id: Date.now().toString()
      }
      setProducts([...products, product])
      setNewProduct({
        id: '',
        name: '',
        provider: '',
        type: '企业贷款',
        description: '',
        interestRate: '',
        loanAmount: '',
        loanTerm: '',
        applicationConditions: '',
        requiredDocuments: '',
        contactPerson: '',
        contactPhone: '',
        publishDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        isPublished: false,
        isRecommended: false,
        views: 0,
        applications: 0,
        approvalRate: '0%'
      })
      setIsCreatingNew(false)
    }
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(product => product.id !== id))
  }

  const handleTogglePublish = (id: string) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, isPublished: !product.isPublished } : product
    ))
  }

  const handleToggleRecommended = (id: string) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, isRecommended: !product.isRecommended } : product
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
        <h2 className="text-2xl font-bold text-gray-800">金融产品管理</h2>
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
            新建产品
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="搜索产品名称或提供商..."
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
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            {productTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {isCreatingNew && (
        <Card>
          <CardHeader>
            <CardTitle>新建金融产品</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">产品名称</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">提供商</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.provider}
                    onChange={(e) => setNewProduct({...newProduct, provider: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">产品类型</label>
                  <select
                    className="admin-form-input w-full"
                    value={newProduct.type}
                    onChange={(e) => setNewProduct({...newProduct, type: e.target.value})}
                  >
                    {productTypes.filter(type => type !== '全部').map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">利率/收益率</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.interestRate}
                    onChange={(e) => setNewProduct({...newProduct, interestRate: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">产品描述</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={6}
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">贷款/投资金额</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.loanAmount}
                    onChange={(e) => setNewProduct({...newProduct, loanAmount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">期限</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.loanTerm}
                    onChange={(e) => setNewProduct({...newProduct, loanTerm: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">申请条件</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={4}
                  value={newProduct.applicationConditions}
                  onChange={(e) => setNewProduct({...newProduct, applicationConditions: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">所需材料</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={4}
                  value={newProduct.requiredDocuments}
                  onChange={(e) => setNewProduct({...newProduct, requiredDocuments: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.contactPerson}
                    onChange={(e) => setNewProduct({...newProduct, contactPerson: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newProduct.contactPhone}
                    onChange={(e) => setNewProduct({...newProduct, contactPhone: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newProduct.publishDate}
                    onChange={(e) => setNewProduct({...newProduct, publishDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newProduct.expiryDate}
                    onChange={(e) => setNewProduct({...newProduct, expiryDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={newProduct.isPublished}
                    onChange={(e) => setNewProduct({...newProduct, isPublished: e.target.checked})}
                  />
                  立即发布
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={newProduct.isRecommended}
                    onChange={(e) => setNewProduct({...newProduct, isRecommended: e.target.checked})}
                  />
                  推荐产品
                </label>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleCreateProduct}>
                  <Save className="mr-2 h-4 w-4" />
                  创建产品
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
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    {product.isRecommended && (
                      <span className="admin-badge admin-badge-danger">推荐</span>
                    )}
                    {!product.isPublished && (
                      <span className="admin-badge admin-badge-warning">未发布</span>
                    )}
                  </div>
                  <CardDescription className="text-sm text-gray-600 mb-2">{product.provider}</CardDescription>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                    <span className="admin-badge admin-badge-primary">{product.type}</span>
                    {product.interestRate && (
                      <span className="flex items-center">
                        <Percent className="mr-1 h-3 w-3" />
                        {product.interestRate}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <DollarSign className="mr-1 h-3 w-3" />
                      {product.loanAmount}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {product.loanTerm}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {isEditing && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingProduct(product)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleTogglePublish(product.id)}
                      >
                        {product.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleToggleRecommended(product.id)}
                      >
                        {product.isRecommended ? '取消推荐' : '推荐'}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-sm line-clamp-3 mb-4">{product.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                <span className="flex items-center">
                  <User className="mr-1 h-3 w-3" />
                  {product.contactPerson}
                </span>
                <span>{product.contactPhone}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span>浏览量: {product.views}</span>
                  <span>申请数: {product.applications}</span>
                </div>
                <span className="flex items-center">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  通过率: {product.approvalRate}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {editingProduct && (
        <Card>
          <CardHeader>
            <CardTitle>编辑金融产品</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">产品名称</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">提供商</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.provider}
                    onChange={(e) => setEditingProduct({...editingProduct, provider: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">产品类型</label>
                  <select
                    className="admin-form-input w-full"
                    value={editingProduct.type}
                    onChange={(e) => setEditingProduct({...editingProduct, type: e.target.value})}
                  >
                    {productTypes.filter(type => type !== '全部').map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">利率/收益率</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.interestRate}
                    onChange={(e) => setEditingProduct({...editingProduct, interestRate: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">产品描述</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={6}
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">贷款/投资金额</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.loanAmount}
                    onChange={(e) => setEditingProduct({...editingProduct, loanAmount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">期限</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.loanTerm}
                    onChange={(e) => setEditingProduct({...editingProduct, loanTerm: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">申请条件</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={4}
                  value={editingProduct.applicationConditions}
                  onChange={(e) => setEditingProduct({...editingProduct, applicationConditions: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">所需材料</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={4}
                  value={editingProduct.requiredDocuments}
                  onChange={(e) => setEditingProduct({...editingProduct, requiredDocuments: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.contactPerson}
                    onChange={(e) => setEditingProduct({...editingProduct, contactPerson: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={editingProduct.contactPhone}
                    onChange={(e) => setEditingProduct({...editingProduct, contactPhone: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={editingProduct.publishDate}
                    onChange={(e) => setEditingProduct({...editingProduct, publishDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={editingProduct.expiryDate}
                    onChange={(e) => setEditingProduct({...editingProduct, expiryDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={editingProduct.isPublished}
                    onChange={(e) => setEditingProduct({...editingProduct, isPublished: e.target.checked})}
                  />
                  已发布
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={editingProduct.isRecommended}
                    onChange={(e) => setEditingProduct({...editingProduct, isRecommended: e.target.checked})}
                  />
                  推荐产品
                </label>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleSaveProduct}>
                  <Save className="mr-2 h-4 w-4" />
                  保存
                </Button>
                <Button variant="secondary" onClick={() => setEditingProduct(null)}>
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

export default FinancialProducts