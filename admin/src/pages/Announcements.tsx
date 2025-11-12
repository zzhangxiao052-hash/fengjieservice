import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bell, Edit, Save, X, Plus, Trash2, Eye, EyeOff, Calendar, User } from 'lucide-react'

interface Announcement {
  id: string
  title: string
  content: string
  author: string
  publishDate: string
  isPublished: boolean
  isTop: boolean
  category: string
  views: number
}

const Announcements: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: '关于园区企业税收优惠政策的通知',
      content: '为贯彻落实国家关于支持中小企业发展的相关政策，园区管委会决定对符合条件的园区企业实行税收优惠政策。具体政策如下：1. 对年纳税额超过100万元的企业，给予地方留存部分50%的返还；2. 对高新技术企业，给予地方留存部分70%的返还；3. 对新入驻企业，前两年给予地方留存部分100%的返还。请各企业于本月底前向园区管委会提交申请材料。',
      author: '园区管委会',
      publishDate: '2023-11-05',
      isPublished: true,
      isTop: true,
      category: '政策通知',
      views: 1250
    },
    {
      id: '2',
      title: '园区智慧停车系统正式启用',
      content: '为提升园区服务水平，解决企业员工停车难问题，园区智慧停车系统将于2023年11月10日正式启用。系统特点：1. 支持车牌自动识别，无需取卡；2. 支持手机APP预约车位；3. 支持无感支付，自动扣费；4. 提供车位实时查询功能。请各企业员工提前下载"智慧园区"APP并完成注册。',
      author: '园区服务中心',
      publishDate: '2023-11-03',
      isPublished: true,
      isTop: false,
      category: '服务通知',
      views: 856
    },
    {
      id: '3',
      title: '园区企业招聘会即将举办',
      content: '为帮助园区企业解决人才招聘问题，园区管委会将于2023年11月20日在园区服务中心举办专场招聘会。已有32家企业报名参加，提供岗位200余个，涵盖技术、管理、生产等多个领域。欢迎园区内外求职者参加。时间：2023年11月20日9:00-16:00，地点：园区服务中心一楼大厅。',
      author: '园区人力资源部',
      publishDate: '2023-11-01',
      isPublished: true,
      isTop: false,
      category: '活动通知',
      views: 632
    },
    {
      id: '4',
      title: '园区食堂菜品满意度调查',
      content: '为提升园区食堂服务质量，更好地满足企业员工就餐需求，园区管委会将开展食堂菜品满意度调查。请各企业员工扫描下方二维码参与调查，填写完整问卷可获得园区食堂5元餐券一张。调查时间：2023年11月1日至11月15日。',
      author: '园区后勤部',
      publishDate: '2023-11-01',
      isPublished: false,
      isTop: false,
      category: '调查通知',
      views: 0
    }
  ])

  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [newAnnouncement, setNewAnnouncement] = useState<Announcement>({
    id: '',
    title: '',
    content: '',
    author: '园区管理员',
    publishDate: new Date().toISOString().split('T')[0],
    isPublished: false,
    isTop: false,
    category: '通知公告',
    views: 0
  })

  const categories = ['政策通知', '服务通知', '活动通知', '调查通知', '其他']

  const handleSaveAnnouncement = () => {
    if (editingAnnouncement) {
      setAnnouncements(announcements.map(ann => 
        ann.id === editingAnnouncement.id ? editingAnnouncement : ann
      ))
      setEditingAnnouncement(null)
    }
  }

  const handleCreateAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.content) {
      const announcement = {
        ...newAnnouncement,
        id: Date.now().toString()
      }
      setAnnouncements([...announcements, announcement])
      setNewAnnouncement({
        id: '',
        title: '',
        content: '',
        author: '园区管理员',
        publishDate: new Date().toISOString().split('T')[0],
        isPublished: false,
        isTop: false,
        category: '通知公告',
        views: 0
      })
      setIsCreatingNew(false)
    }
  }

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(ann => ann.id !== id))
  }

  const handleTogglePublish = (id: string) => {
    setAnnouncements(announcements.map(ann => 
      ann.id === id ? { ...ann, isPublished: !ann.isPublished } : ann
    ))
  }

  const handleToggleTop = (id: string) => {
    setAnnouncements(announcements.map(ann => 
      ann.id === id ? { ...ann, isTop: !ann.isTop } : ann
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
        <h2 className="text-2xl font-bold text-gray-800">公告管理</h2>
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
            新建公告
          </Button>
        </div>
      </div>

      {isCreatingNew && (
        <Card>
          <CardHeader>
            <CardTitle>新建公告</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">公告标题</label>
                <input
                  type="text"
                  className="admin-form-input w-full"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">公告内容</label>
                <textarea
                  className="admin-form-input w-full"
                  rows={6}
                  value={newAnnouncement.content}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布人</label>
                  <input
                    type="text"
                    className="admin-form-input w-full"
                    value={newAnnouncement.author}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, author: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                  <input
                    type="date"
                    className="admin-form-input w-full"
                    value={newAnnouncement.publishDate}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, publishDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">公告类别</label>
                  <select
                    className="admin-form-input w-full"
                    value={newAnnouncement.category}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, category: e.target.value})}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={newAnnouncement.isPublished}
                      onChange={(e) => setNewAnnouncement({...newAnnouncement, isPublished: e.target.checked})}
                    />
                    立即发布
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={newAnnouncement.isTop}
                      onChange={(e) => setNewAnnouncement({...newAnnouncement, isTop: e.target.checked})}
                    />
                    置顶显示
                  </label>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleCreateAnnouncement}>
                  <Save className="mr-2 h-4 w-4" />
                  创建公告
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
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <CardTitle className="text-lg">{announcement.title}</CardTitle>
                    {announcement.isTop && (
                      <span className="admin-badge admin-badge-danger">置顶</span>
                    )}
                    {!announcement.isPublished && (
                      <span className="admin-badge admin-badge-warning">未发布</span>
                    )}
                    <span className="admin-badge admin-badge-success">{announcement.category}</span>
                  </div>
                  <CardDescription className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <User className="mr-1 h-3 w-3" />
                      {announcement.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {announcement.publishDate}
                    </span>
                    <span>浏览量: {announcement.views}</span>
                  </CardDescription>
                </div>
                <div className="flex space-x-1">
                  {isEditing && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingAnnouncement(announcement)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteAnnouncement(announcement.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleTogglePublish(announcement.id)}
                      >
                        {announcement.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleToggleTop(announcement.id)}
                      >
                        {announcement.isTop ? '取消置顶' : '置顶'}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {editingAnnouncement?.id === announcement.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">公告标题</label>
                    <input
                      type="text"
                      className="admin-form-input w-full"
                      value={editingAnnouncement.title}
                      onChange={(e) => setEditingAnnouncement({...editingAnnouncement, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">公告内容</label>
                    <textarea
                      className="admin-form-input w-full"
                      rows={6}
                      value={editingAnnouncement.content}
                      onChange={(e) => setEditingAnnouncement({...editingAnnouncement, content: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">发布人</label>
                      <input
                        type="text"
                        className="admin-form-input w-full"
                        value={editingAnnouncement.author}
                        onChange={(e) => setEditingAnnouncement({...editingAnnouncement, author: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">发布日期</label>
                      <input
                        type="date"
                        className="admin-form-input w-full"
                        value={editingAnnouncement.publishDate}
                        onChange={(e) => setEditingAnnouncement({...editingAnnouncement, publishDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">公告类别</label>
                      <select
                        className="admin-form-input w-full"
                        value={editingAnnouncement.category}
                        onChange={(e) => setEditingAnnouncement({...editingAnnouncement, category: e.target.value})}
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="mr-2"
                          checked={editingAnnouncement.isPublished}
                          onChange={(e) => setEditingAnnouncement({...editingAnnouncement, isPublished: e.target.checked})}
                        />
                        已发布
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="mr-2"
                          checked={editingAnnouncement.isTop}
                          onChange={(e) => setEditingAnnouncement({...editingAnnouncement, isTop: e.target.checked})}
                        />
                        置顶显示
                      </label>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleSaveAnnouncement}>
                      <Save className="mr-2 h-4 w-4" />
                      保存
                    </Button>
                    <Button variant="secondary" onClick={() => setEditingAnnouncement(null)}>
                      取消
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-700 whitespace-pre-line">{announcement.content}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}

export default Announcements