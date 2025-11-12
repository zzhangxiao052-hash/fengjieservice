import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Building, 
  Users, 
  TrendingUp, 
  FileText, 
  CreditCard, 
  Truck,
  Factory,
  Store,
  Users2,
  CheckCircle
} from 'lucide-react'

const Dashboard: React.FC = () => {
  const stats = [
    { title: '园区企业总数', value: '128', icon: Building, color: 'bg-blue-500' },
    { title: '注册用户', value: '1,245', icon: Users, color: 'bg-green-500' },
    { title: '本月新增项目', value: '12', icon: TrendingUp, color: 'bg-purple-500' },
    { title: '政策文件', value: '45', icon: FileText, color: 'bg-orange-500' },
    { title: '金融产品', value: '28', icon: CreditCard, color: 'bg-red-500' },
    { title: '物流企业', value: '15', icon: Truck, color: 'bg-cyan-500' },
    { title: '产能共享', value: '36', icon: Factory, color: 'bg-indigo-500' },
    { title: '云商店铺', value: '52', icon: Store, color: 'bg-pink-500' },
    { title: '协作任务', value: '89', icon: Users2, color: 'bg-teal-500' },
    { title: '待审核企业', value: '7', icon: CheckCircle, color: 'bg-yellow-500' },
  ]

  const recentActivities = [
    { id: 1, type: '企业入驻', title: '智能制造科技有限公司申请入驻', time: '2小时前', status: 'pending' },
    { id: 2, type: '政策发布', title: '《关于促进园区企业创新发展的若干措施》已发布', time: '5小时前', status: 'completed' },
    { id: 3, type: '金融产品', title: '工商银行新增"科创信用贷"产品', time: '1天前', status: 'completed' },
    { id: 4, type: '产能共享', title: '精密加工中心发布新的产能信息', time: '2天前', status: 'completed' },
    { id: 5, type: '协作任务', title: '电子厂发布零件加工协作任务', time: '3天前', status: 'completed' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-full ${stat.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>最近活动</CardTitle>
            <CardDescription>园区最新的动态和活动</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activity.type === '企业入驻' ? 'bg-blue-100 text-blue-800' :
                    activity.type === '政策发布' ? 'bg-green-100 text-green-800' :
                    activity.type === '金融产品' ? 'bg-purple-100 text-purple-800' :
                    activity.type === '产能共享' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-teal-100 text-teal-800'
                  }`}>
                    {activity.type}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>系统概览</CardTitle>
            <CardDescription>智慧园区服务系统各模块运行状态</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">园区概况服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">公告服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">政策服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">招商项目服务</span>
                <span className="admin-badge admin-badge-warning">需要更新</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">金融服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">人才服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">物流服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">企业应用服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">产能共享服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">云商店铺服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">生产协作服务</span>
                <span className="admin-badge admin-badge-success">正常运行</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}

export default Dashboard