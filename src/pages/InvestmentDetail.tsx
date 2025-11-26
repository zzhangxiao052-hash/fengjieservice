import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Phone, Mail, User, Building2, Calendar, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function InvestmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const project = {
    id: Number(id),
    title: '先进制造业项目招商',
    category: '智能制造',
    status: '招商中',
    publishDate: '2025-10-15',
    location: '奉节工业园区A区',
    area: '200亩',
    investment: '5亿元',
    description: '本项目旨在引进智能装备制造、新材料等领域的优质企业。园区提供标准厂房或工业用地，配套设施完善，交通便利。重点引进数控机床、工业机器人、智能成套装备等高端装备制造产业。',
    advantages: [
      { title: '区位优势', desc: '紧邻高速路口，距离高铁站15分钟车程' },
      { title: '产业基础', desc: '周边已聚集多家上下游配套企业' },
      { title: '人力资源', desc: '周边有多所职业技术院校，用工保障有力' },
      { title: '政策支持', desc: '享受西部大开发及三峡库区产业扶持政策' }
    ],
    requirements: [
      '符合国家产业政策和园区产业规划',
      '投资强度不低于200万元/亩',
      '年产值不低于300万元/亩',
      '符合环保及安全生产要求'
    ],
    contact: {
      name: '张经理',
      department: '招商服务局',
      phone: '023-12345678',
      email: 'investment@fengjie.gov.cn',
      address: '奉节县行政中心3号楼'
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6 border-l-4 border-blue-600">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h1>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                    {project.category}
                  </Badge>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                    {project.status}
                  </Badge>
                  <span className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    发布时间：{project.publishDate}
                  </span>
                </div>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-md">
                意向咨询
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-gray-100">
              <div>
                <p className="text-sm text-gray-500 mb-1">项目地点</p>
                <p className="font-medium text-gray-900">{project.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">规划面积</p>
                <p className="font-medium text-gray-900">{project.area}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">预计投资</p>
                <p className="font-medium text-blue-600">{project.investment}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">联系人</p>
                <p className="font-medium text-gray-900">{project.contact.name}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    项目介绍
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    项目优势
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.advantages.map((adv, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-1">{adv.title}</h3>
                        <p className="text-sm text-gray-600">{adv.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    准入条件
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    {project.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>联系方式</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">联系人</p>
                      <p className="font-medium">{project.contact.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">部门</p>
                      <p className="font-medium">{project.contact.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">电话</p>
                      <p className="font-medium">{project.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">邮箱</p>
                      <p className="font-medium">{project.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">地址</p>
                      <p className="font-medium">{project.contact.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
