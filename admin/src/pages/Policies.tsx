import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Edit, Save, X, Plus, Trash2, Eye, EyeOff, Calendar, User, Search, Filter } from 'lucide-react'

interface Policy {
  id: string
  title: string
  content: string
  author: string
  publishDate: string
  effectiveDate: string
  expiryDate: string
  isPublished: boolean
  category: string
  views: number
  attachments: string[]
}

const Policies: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [policies, setPolicies] = useState<Policy[]>([
    {
      id: '1',
      title: '关于促进园区企业创新发展的若干政策',
      content: '为深入贯彻落实创新驱动发展战略，加快园区企业转型升级，特制定以下政策：\n一、支持企业技术创新\n1. 对企业研发投入给予最高50%的补贴，单个企业年度补贴金额不超过200万元。\n2. 对获得国家级、省级、市级认定的研发平台，分别给予100万元、50万元、20万元的一次性奖励。\n3. 对获得发明专利授权的企业，每件给予1万元奖励。\n\n二、支持企业人才引进\n1. 对引进高层次人才的企业，给予每人最高20万元的人才引进补贴。\n2. 对企业员工攻读在职硕士、博士学位并取得学历的，给予50%的学费补贴。\n\n三、支持企业市场拓展\n1. 对参加国内外知名展会的企业，给予展位费50%的补贴，单个企业年度补贴金额不超过10万元。\n2. 对获得国际、国内知名认证的企业，给予认证费用50%的补贴，单个企业年度补贴金额不超过5万元。',
      author: '园区管委会',
      publishDate: '2023-10-15',
      effectiveDate: '2023-11-01',
      expiryDate: '2025-12-31',
      isPublished: true,
      category: '创新发展',
      views: 1856,
      attachments: ['政策实施细则.pdf', '申请表.docx']
    },
    {
      id: '2',
      title: '园区企业税收优惠政策实施细则',
      content: '根据《关于促进园区企业创新发展的若干政策》，现就税收优惠政策制定如下实施细则：\n\n一、适用范围\n本细则适用于在园区内注册、纳税，且符合国家产业政策导向的企业。\n\n二、优惠标准\n1. 对年纳税额超过100万元的企业，给予地方留存部分50%的返还。\n2. 对高新技术企业，给予地方留存部分70%的返还。\n3. 对新入驻企业，前两年给予地方留存部分100%的返还。\n\n三、申请条件\n1. 企业在园区内注册经营满一年以上。\n2. 企业无欠税记录。\n3. 企业无重大违法违规记录。\n\n四、申请材料\n1. 企业营业执照复印件。\n2. 税务登记证复印件。\n3. 近三年纳税证明。\n4. 其他相关证明材料。',
      author: '园区财政局',
      publishDate: '2023-10-20',
      effectiveDate: '2023-11-01',
      expiryDate: '2024-12-31',
      isPublished: true,
      category: '税收优惠',
      views: 1423,
      attachments: ['税收优惠政策申请表.pdf', '办理流程.docx']
    },
    {
      id: '3',
      title: '园区人才公寓管理办法',
      content: '为优化园区人才发展环境，解决企业人才住房问题，特制定本办法：\n\n一、申请条件\n1. 在园区企业工作满一年以上的正式员工。\n2. 具有本科及以上学历或中级及以上职称。\n3. 本人及配偶在本地无自有住房。\n\n二、房源情况\n园区人才公寓共200套，分为一室一厅、两室一厅两种户型，面积分别为45平方米、65平方米。\n\n三、租金标准\n1. 一室一厅：每月800元。\n2. 两室一厅：每月1200元。\n\n四、申请流程\n1. 企业统一提交申请材料。\n2. 园区管委会审核。\n3. 公示5个工作日。\n4. 签订租赁合同。\n\n五、租赁期限\n人才公寓租赁期限最长不超过3年，期满后如符合条件可续租。',
      author: '园区人力资源部',
      publishDate: '2023-11-01',
      effectiveDate: '2023-12-01',
      expiryDate: '2025-12-31',
      isPublished: true,
      category: '人才政策',
      views: 987,
      attachments: ['人才公寓申请表.pdf', '户型图.jpg']
    },
    {
      id: '4',
      title: '园区企业环保奖励办法',
      content: '为鼓励园区企业加强环境保护，推动绿色发展，特制定本办法：\n\n一、奖励对象\n在园区内注册经营，且环保工作表现突出的企业。\n\n二、奖励标准\n1. 获得国家级绿色工厂认定的企业，奖励50万元。\n2. 获得省级绿色工厂认定的企业，奖励30万元。\n3. 获得市级绿色工厂认定的企业，奖励20万元。\n4. 通过ISO14001环境管理体系认证的企业，奖励10万元。\n\n三、申请条件\n1. 企业近三年内无环境违法行为。\n2. 企业污染物排放符合国家和地方标准。\n3. 企业有完善的环保管理制度。\n\n四、申请材料\n1. 企业基本情况介绍。\n2. 环保工作总结。\n3. 相关认证证书复印件。\n4. 其他证明材料。',
      author: '园区环保局',
      publishDate: '2023-11-05',
      effectiveDate: '2023-12-01',
      expiryDate: '2024-12-31',
      isPublished: false,
      category: '环保政策',
      views: 0,
      attachments: ['环保奖励申请表.pdf']
    }
  ])

  const [editingPolicy, setEditingPolicy] = useState<Policy | null>(null)
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [newPolicy, setNewPolicy] = useState<Policy>({
    id: '',
    title: '',
    content: '',
    author: '园区管委会',
    publishDate: new Date().toISOString().split('T')[0],
    effectiveDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toISOString().split('T')[0],
    isPublished: false,
    category: '创新发展',
    views: 0,
    attachments: []
  })

  const categories = ['全部', '创新发展', '税收优惠', '人才政策', '环保政策', '其他']

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         policy.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === '全部' || policy.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSavePolicy = () => {
    if (editingPolicy) {
      setPolicies(policies.map(policy => 
        policy.id === editingPolicy.id ? editingPolicy : policy
      ))
      setEditingPolicy(null)
    }
  }

  const handleCreatePolicy = () => {
    if (newPolicy.title && newPolicy.content) {
      const policy = {
        ...newPolicy,
        id: Date.now().toString()
      }
      setPolicies([...policies, policy])
      setNewPolicy({
        id: '',
        title: '',
        content: '',
        author: '园区管委会',
        publishDate: new Date().toISOString().split('T')[0],
        effectiveDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toISOString().split('T')[0],
        isPublished: false,
        category: '创新发展',
        views: 0,
        attachments: []
      })
      setIsCreatingNew(false)
    }
  }

  const handleDeletePolicy = (id: string) => {
    setPolicies(policies.filter(policy => policy.id !== id))
  }

  const handleTogglePublish = (id: string) => {
    setPolicies(policies.map(policy => 
      policy.id === id ? { ...policy, isPublished: !policy.isPublished } : policy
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
        <h2 className="text-2xl font-bold text-gray-800">政策管理</h2>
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
            新建政策
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="搜索政策标题或内容..."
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
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {isCreatingNew && (
        <Card>
          <CardHeader>
            <CardTitle>新建政策</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">政策标题</label>
                <input
                  type="text"
                  className="admin-form-input w-full"
                  value={newPolicy.title}
                  onChange={(e) => setNewPolicy({...newPolicy, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">政策内容</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={8}
                  value={newPolicy.content}
                  onChange={(e) => setNewPolicy({...newPolicy, content: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newPolicy.author}
                    onChange={(e) => setNewPolicy({...newPolicy, author: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newPolicy.publishDate}
                    onChange={(e) => setNewPolicy({...newPolicy, publishDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">生效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newPolicy.effectiveDate}
                    onChange={(e) => setNewPolicy({...newPolicy, effectiveDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newPolicy.expiryDate}
                    onChange={(e) => setNewPolicy({...newPolicy, expiryDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">政策类别</label>
                  <select
                    className="admin-form-input w-full"
                    value={newPolicy.category}
                    onChange={(e) => setNewPolicy({...newPolicy, category: e.target.value})}
                  >
                    {categories.filter(cat => cat !== '全部').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={newPolicy.isPublished}
                      onChange={(e) => setNewPolicy({...newPolicy, isPublished: e.target.checked})}
                    />
                    立即发布
                  </label>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleCreatePolicy}>
                  <Save className="mr-2 h-4 w-4" />
                  创建政策
                </Button>
                <Button variant="secondary" onClick={() => setIsCreatingNew(false)}>
                  取消
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {filteredPolicies.map((policy) => (
          <Card key={policy.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <CardTitle className="text-lg">{policy.title}</CardTitle>
                    {!policy.isPublished && (
                      <span className="admin-badge admin-badge-warning">未发布</span>
                    )}
                    <span className="admin-badge admin-badge-success">{policy.category}</span>
                  </div>
                  <CardDescription className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <User className="mr-1 h-3 w-3" />
                      {policy.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      发布日期: {policy.publishDate}
                    </span>
                    <span>生效日期: {policy.effectiveDate}</span>
                    <span>失效日期: {policy.expiryDate}</span>
                    <span>浏览量: {policy.views}</span>
                  </CardDescription>
                </div>
                <div className="flex space-x-1">
                  {isEditing && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingPolicy(policy)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeletePolicy(policy.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleTogglePublish(policy.id)}
                      >
                        {policy.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {editingPolicy?.id === policy.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">政策标题</label>
                    <input
                      type="text"
                      className="admin-form-input w-full"
                      value={editingPolicy.title}
                      onChange={(e) => setEditingPolicy({...editingPolicy, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">政策内容</label>
                    <textarea
                      className="admin-form-input w-full"
                      rows={8}
                      value={editingPolicy.content}
                      onChange={(e) => setEditingPolicy({...editingPolicy, content: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">发布人</label>
                      <input
                        type="text"
                        className="admin-form-input w-full"
                        value={editingPolicy.author}
                        onChange={(e) => setEditingPolicy({...editingPolicy, author: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                      <input
                        type="date"
                        className="admin-form-input w-full"
                        value={editingPolicy.publishDate}
                        onChange={(e) => setEditingPolicy({...editingPolicy, publishDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">生效日期</label>
                      <input
                        type="date"
                        className="admin-form-input w-full"
                        value={editingPolicy.effectiveDate}
                        onChange={(e) => setEditingPolicy({...editingPolicy, effectiveDate: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">失效日期</label>
                      <input
                        type="date"
                        className="admin-form-input w-full"
                        value={editingPolicy.expiryDate}
                        onChange={(e) => setEditingPolicy({...editingPolicy, expiryDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">政策类别</label>
                      <select
                        className="admin-form-input w-full"
                        value={editingPolicy.category}
                        onChange={(e) => setEditingPolicy({...editingPolicy, category: e.target.value})}
                      >
                        {categories.filter(cat => cat !== '全部').map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="mr-2"
                          checked={editingPolicy.isPublished}
                          onChange={(e) => setEditingPolicy({...editingPolicy, isPublished: e.target.checked})}
                        />
                        已发布
                      </label>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleSavePolicy}>
                      <Save className="mr-2 h-4 w-4" />
                      保存
                    </Button>
                    <Button variant="secondary" onClick={() => setEditingPolicy(null)}>
                      取消
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-gray-700 whitespace-pre-line">{policy.content}</p>
                  {policy.attachments.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">附件:</h4>
                      <div className="flex flex-wrap gap-2">
                        {policy.attachments.map((attachment, index) => (
                          <div key={index} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded text-sm">
                            <FileText className="h-3 w-3" />
                            <span>{attachment}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}

export default Policies