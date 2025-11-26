import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, DollarSign, Building2, Eye, Clock, CheckCircle, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function CollaborationTaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const task = {
    id: Number(id),
    title: '精密零件加工任务',
    type: '加工',
    company: '机械制造公司',
    description: '本公司因业务扩展，急需一批精密零件加工服务。要求拥有五轴加工中心，精度达到0.01mm。需提供材料证明及检测报告。',
    requirements: [
      '拥有五轴加工中心设备',
      '加工精度达到0.01mm',
      '具有ISO9001质量体系认证',
      '能提供材料证明及全尺寸检测报告',
      '交货期严格控制在合同约定时间内'
    ],
    deadline: '2025-10-28',
    budget: '5-8万',
    status: '招标中',
    quotes: 15,
    views: 89,
    publishDate: '2025-10-15',
    contact: {
      person: '李经理',
      phone: '13900139000',
      email: 'purchase@example.com'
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge>{task.type}</Badge>
                        <Badge variant={task.status === '招标中' ? 'default' : 'secondary'} className={task.status === '招标中' ? 'bg-green-600' : ''}>
                          {task.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl mb-2">{task.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          截止日期：{task.deadline}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {task.views}次浏览
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-bold mb-3">需求描述</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {task.description}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold mb-3">具体要求</h3>
                    <ul className="space-y-2">
                      {task.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle className="w-4 h-4 text-blue-600 mt-1 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  
                  <section>
                    <h3 className="text-lg font-bold mb-3">附件下载</h3>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-100">
                      <FileText className="w-8 h-8 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">零件图纸.pdf</p>
                        <p className="text-xs text-gray-500">2.5MB</p>
                      </div>
                      <Button variant="outline" size="sm" className="ml-auto">
                        下载
                      </Button>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">项目预算</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-2xl font-bold text-red-600 mb-4">
                    <DollarSign className="w-6 h-6" />
                    {task.budget}
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 size-lg">
                    立即报价
                  </Button>
                  <p className="text-center text-sm text-gray-500 mt-2">
                    已有 {task.quotes} 人参与报价
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">发布方信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">{task.company}</p>
                      <p className="text-xs text-gray-500">发布于 {task.publishDate}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600 mb-1">联系人：{task.contact.person}</p>
                    <p className="text-sm text-gray-600">电话：{task.contact.phone}</p>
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
