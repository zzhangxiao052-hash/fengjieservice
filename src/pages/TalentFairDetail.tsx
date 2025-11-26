import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, Users, Briefcase, Building2, Phone, Mail } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function TalentFairDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - in a real app this would come from an API based on the ID
  const fair = {
    id: Number(id),
    title: '2024春季校园招聘会',
    date: '2024-03-15',
    time: '09:00 - 17:00',
    location: '奉节县体育馆',
    organizer: '奉节县人力资源和社会保障局',
    description: '为促进高校毕业生就业，满足园区企业人才需求，特举办2024春季校园招聘会。本次招聘会汇集了园区内外50余家优质企业，提供涵盖互联网、智能制造、新材料等多个领域的300+就业岗位。',
    highlights: [
      '50+ 优质企业现场招聘',
      '300+ 高薪岗位虚位以待',
      '现场简历诊断与就业指导',
      '知名企业HR现场宣讲'
    ],
    requirements: [
      '请携带个人简历（建议准备5份以上）',
      '请携带身份证及相关学历证明复印件',
      '着装整洁，注意个人形象'
    ],
    contact: {
      person: '张老师',
      phone: '023-12345678',
      email: 'jobfair@fengjie.gov.cn'
    },
    status: '进行中'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          className="mb-6 hover:bg-transparent hover:text-blue-600 p-0"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回列表
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="shadow-lg overflow-hidden mb-6">
            <div className="bg-blue-600 h-32 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-90" />
              <div className="absolute bottom-6 left-6 text-white">
                <Badge className="mb-2 bg-white/20 hover:bg-white/30 text-white border-none">
                  {fair.status}
                </Badge>
                <h1 className="text-2xl font-bold">{fair.title}</h1>
              </div>
            </div>
            
            <CardContent className="pt-6 space-y-8">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span>{fair.date} {fair.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>{fair.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <span>主办方：{fair.organizer}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span>预计参会人数：1000+</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    <span>提供岗位：300+</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold mb-3">活动介绍</h3>
                <p className="text-gray-600 leading-relaxed">
                  {fair.description}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-lg font-semibold mb-3">活动亮点</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fair.highlights.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-600">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="text-lg font-semibold mb-3">参会须知</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <ul className="space-y-2">
                    {fair.requirements.map((req, index) => (
                      <li key={index} className="text-gray-600 text-sm">
                        {index + 1}. {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">联系方式</h3>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>联系人：{fair.contact.person}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>电话：{fair.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>邮箱：{fair.contact.email}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 h-12 text-lg">
                  立即报名
                </Button>
                <Button variant="outline" className="flex-1 h-12 text-lg">
                  分享活动
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
