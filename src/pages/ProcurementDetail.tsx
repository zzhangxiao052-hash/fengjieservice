import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, FileText, Building2, Clock, Download, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function ProcurementDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const procurement = {
    id: Number(id),
    title: '年度办公设备采购项目',
    type: '物资采购',
    department: '行政管理部',
    budget: '50万',
    deadline: '2025-10-30',
    status: '进行中',
    publishDate: '2025-10-15',
    description: '因园区办公需求，现需采购一批办公设备，包括台式电脑、笔记本电脑、打印机、复印机等。欢迎符合条件的供应商参与投标。',
    items: [
      { name: '台式电脑', spec: 'i7/16G/512G', quantity: '50台' },
      { name: '笔记本电脑', spec: 'i5/16G/512G', quantity: '20台' },
      { name: '多功能打印机', spec: 'A3/A4彩色打印', quantity: '5台' },
      { name: '投影仪', spec: '4K高清', quantity: '10台' }
    ],
    requirements: [
      '供应商必须具有独立法人资格',
      '具有良好的商业信誉和健全的财务会计制度',
      '具有履行合同所必需的设备和专业技术能力',
      '有依法缴纳税收和社会保障资金的良好记录',
      '参加本次采购活动前三年内，在经营活动中没有重大违法记录'
    ],
    timeline: [
      { date: '2025-10-15', event: '发布招标公告' },
      { date: '2025-10-20', event: '答疑截止' },
      { date: '2025-10-30', event: '投标截止' },
      { date: '2025-11-05', event: '开标评标' },
      { date: '2025-11-10', event: '结果公示' }
    ],
    contact: {
      person: '王主任',
      phone: '023-88889999',
      email: 'procurement@fengjie.gov.cn',
      address: '奉节县行政中心3号楼205室'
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
          <Card className="mb-8 shadow-lg">
            <CardHeader className="border-b bg-white rounded-t-lg pb-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Badge>{procurement.type}</Badge>
                    <Badge variant={procurement.status === '进行中' ? 'default' : 'secondary'} className={procurement.status === '进行中' ? 'bg-green-600' : ''}>
                      {procurement.status}
                    </Badge>
                  </div>
                  <h1 className="text-2xl font-bold mb-3">{procurement.title}</h1>
                  <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      采购单位：{procurement.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      发布日期：{procurement.publishDate}
                    </span>
                    <span className="flex items-center gap-1 text-red-600 font-medium">
                      <Clock className="w-4 h-4" />
                      截止日期：{procurement.deadline}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">预算金额</p>
                  <p className="text-2xl font-bold text-red-600">{procurement.budget}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      项目概况
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {procurement.description}
                    </p>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                      <h3 className="font-medium mb-3">采购清单</h3>
                      <div className="space-y-2">
                        {procurement.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-2 last:pb-0">
                            <span className="text-gray-700">{item.name}（{item.spec}）</span>
                            <span className="font-medium">{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      资格要求
                    </h2>
                    <ul className="space-y-3">
                      {procurement.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-blue-600" />
                      相关附件
                    </h2>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-100 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-red-500" />
                          <div>
                            <p className="font-medium text-sm">招标文件.pdf</p>
                            <p className="text-xs text-gray-500">2.5MB</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          下载
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-100 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-blue-500" />
                          <div>
                            <p className="font-medium text-sm">采购清单明细.xlsx</p>
                            <p className="text-xs text-gray-500">156KB</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          下载
                        </Button>
                      </div>
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-blue-50 border-blue-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base text-blue-900">项目流程</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 relative pl-4 border-l-2 border-blue-200 ml-2">
                        {procurement.timeline.map((item, index) => (
                          <div key={index} className="relative">
                            <div className={`absolute -left-[21px] top-1.5 w-3 h-3 rounded-full border-2 border-white ${index === 0 ? 'bg-blue-600' : 'bg-gray-300'}`} />
                            <p className="text-xs text-gray-500 mb-0.5">{item.date}</p>
                            <p className={`text-sm font-medium ${index === 0 ? 'text-blue-700' : 'text-gray-700'}`}>{item.event}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Building2 className="w-4 h-4" />
                        <span>{procurement.contact.person}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{procurement.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{procurement.contact.address}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 size-lg">
                    我要投标
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
