import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Edit, Save, X, Plus, Trash2 } from 'lucide-react'

interface Location {
  id: string
  name: string
  description: string
  image: string
}

interface Advantage {
  id: string
  title: string
  description: string
  icon: string
}

const ParkOverview: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [locations, setLocations] = useState<Location[]>([
    {
      id: '1',
      name: '奉节县智慧园区',
      description: '位于重庆市奉节县，占地面积约5000亩，是集产业、研发、生活于一体的现代化产业园区。',
      image: 'https://picsum.photos/seed/park-overview/800/400.jpg'
    }
  ])

  const [advantages, setAdvantages] = useState<Advantage[]>([
    {
      id: '1',
      title: '地理位置优越',
      description: '地处长江经济带核心区域，交通便利，距重庆主城区仅2小时车程。',
      icon: 'map'
    },
    {
      id: '2',
      title: '产业基础雄厚',
      description: '已形成智能制造、电子信息、新材料等产业集群，拥有企业120余家。',
      icon: 'industry'
    },
    {
      id: '3',
      title: '政策支持有力',
      description: '享受西部大开发、长江经济带等多项国家政策支持，税收优惠力度大。',
      icon: 'policy'
    },
    {
      id: '4',
      title: '人才资源丰富',
      description: '周边有多所高等院校和职业技术学院，为企业提供充足的人才保障。',
      icon: 'talent'
    }
  ])

  const [editingLocation, setEditingLocation] = useState<Location | null>(null)
  const [editingAdvantage, setEditingAdvantage] = useState<Advantage | null>(null)

  const handleSaveLocation = () => {
    if (editingLocation) {
      setLocations(locations.map(loc => 
        loc.id === editingLocation.id ? editingLocation : loc
      ))
      setEditingLocation(null)
    }
  }

  const handleSaveAdvantage = () => {
    if (editingAdvantage) {
      setAdvantages(advantages.map(adv => 
        adv.id === editingAdvantage.id ? editingAdvantage : adv
      ))
      setEditingAdvantage(null)
    }
  }

  const handleAddAdvantage = () => {
    const newAdvantage: Advantage = {
      id: Date.now().toString(),
      title: '新优势',
      description: '请添加优势描述',
      icon: 'star'
    }
    setAdvantages([...advantages, newAdvantage])
    setEditingAdvantage(newAdvantage)
  }

  const handleDeleteAdvantage = (id: string) => {
    setAdvantages(advantages.filter(adv => adv.id !== id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">园区概况管理</h2>
        <Button 
          onClick={() => setIsEditing(!isEditing)}
          variant={isEditing ? "secondary" : "default"}
        >
          {isEditing ? <X className="mr-2 h-4 w-4" /> : <Edit className="mr-2 h-4 w-4" />}
          {isEditing ? '取消编辑' : '编辑'}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="mr-2 h-5 w-5" />
            园区位置
          </CardTitle>
          <CardDescription>管理园区的基本位置信息</CardDescription>
        </CardHeader>
        <CardContent>
          {locations.map((location) => (
            <div key={location.id} className="space-y-4">
              {editingLocation?.id === location.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">园区名称</label>
                    <input
                      type="text"
                      className="admin-form-input w-full"
                      value={editingLocation.name}
                      onChange={(e) => setEditingLocation({...editingLocation, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">园区描述</label>
                    <textarea
                      className="admin-form-input w-full"
                      rows={3}
                      value={editingLocation.description}
                      onChange={(e) => setEditingLocation({...editingLocation, description: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">图片URL</label>
                    <input
                      type="text"
                      className="admin-form-input w-full"
                      value={editingLocation.image}
                      onChange={(e) => setEditingLocation({...editingLocation, image: e.target.value})}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleSaveLocation}>
                      <Save className="mr-2 h-4 w-4" />
                      保存
                    </Button>
                    <Button variant="secondary" onClick={() => setEditingLocation(null)}>
                      取消
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="aspect-video w-full overflow-hidden rounded-md mb-4">
                    <img 
                      src={location.image} 
                      alt={location.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{location.name}</h3>
                  <p className="text-gray-600 mb-4">{location.description}</p>
                  {isEditing && (
                    <Button 
                      variant="outline" 
                      onClick={() => setEditingLocation(location)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      编辑
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>园区优势</CardTitle>
          <CardDescription>管理园区的核心优势信息</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {advantages.map((advantage) => (
              <div key={advantage.id} className="border rounded-lg p-4">
                {editingAdvantage?.id === advantage.id ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">优势标题</label>
                      <input
                        type="text"
                        className="admin-form-input w-full"
                        value={editingAdvantage.title}
                        onChange={(e) => setEditingAdvantage({...editingAdvantage, title: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">优势描述</label>
                      <textarea
                        className="admin-form-input w-full"
                        rows={3}
                        value={editingAdvantage.description}
                        onChange={(e) => setEditingAdvantage({...editingAdvantage, description: e.target.value})}
                      />
                    </div>
                    <div className="flex space-x-2">
                      <Button onClick={handleSaveAdvantage}>
                        <Save className="mr-2 h-4 w-4" />
                        保存
                      </Button>
                      <Button variant="secondary" onClick={() => setEditingAdvantage(null)}>
                        取消
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">{advantage.title}</h3>
                      {isEditing && (
                        <div className="flex space-x-1">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setEditingAdvantage(advantage)}
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteAdvantage(advantage.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600">{advantage.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {isEditing && (
            <div className="mt-4">
              <Button onClick={handleAddAdvantage} variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                添加优势
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default ParkOverview