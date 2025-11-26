import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Briefcase, GraduationCap, DollarSign, Building2, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function TalentJobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const job = {
    id: Number(id),
    position: '高级机械工程师',
    company: '精密制造有限公司',
    salary: '15k-25k',
    location: '奉节工业园区',
    experience: '5-10年',
    education: '本科及以上',
    type: '全职',
    publishDate: '2025-10-15',
    tags: ['五险一金', '年底双薪', '带薪年假', '包吃住'],
    description: '负责公司新产品的结构设计、开发及改进工作；负责指导生产现场的技术问题解决；参与新产品的试制、测试及验收工作。',
    requirements: [
      '机械设计制造及其自动化等相关专业本科及以上学历',
      '5年以上机械设计工作经验，熟悉机械加工工艺',
      '熟练使用SolidWorks、AutoCAD等设计软件',
      '具有良好的沟通协调能力和团队合作精神',
      '有大型非标自动化设备设计经验者优先'
    ],
    benefits: [
      '具有竞争力的薪酬体系',
      '完善的培训机制和晋升通道',
      '舒适的办公环境和员工宿舍',
      '定期体检和团建活动'
    ],
    contact: {
      person: '张HR',
      phone: '023-12345678',
      email: 'hr@example.com'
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
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
                    {job.position}
                    <Badge variant="secondary" className="text-blue-600 bg-blue-50">
                      {job.type}
                    </Badge>
                  </h1>
                  <div className="text-xl font-bold text-red-600 mb-4">{job.salary}</div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.experience}
                    </span>
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      {job.education}
                    </span>
                  </div>
                </div>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  立即投递
                </Button>
              </div>
            </CardHeader>
            <CardContent className="border-t pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-lg font-bold mb-3">职位福利</h2>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="px-3 py-1 bg-gray-50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-3">职位描述</h2>
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {job.description}
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-3">任职要求</h2>
                    <ul className="space-y-2">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-gray-50 border-gray-100 shadow-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        公司信息
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <h3 className="font-bold mb-2">{job.company}</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>行业：智能制造</p>
                        <p>规模：100-499人</p>
                        <p>性质：民营企业</p>
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        查看公司主页
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm text-gray-600">
                      <p>联系人：{job.contact.person}</p>
                      <p>电话：{job.contact.phone}</p>
                      <p>邮箱：{job.contact.email}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
