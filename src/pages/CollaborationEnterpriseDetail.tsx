import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Star, Award, Briefcase, Phone, Mail, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CollaborationEnterpriseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const enterprise = {
    id: Number(id),
    name: '精密加工厂',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300',
    description: '本厂成立于2010年，是一家专业从事精密机械零部件加工的高新技术企业。拥有先进的生产设备和检测仪器，致力于为客户提供高品质的产品和服务。',
    rating: 4.9,
    projects: 156,
    location: '奉节工业园区B区',
    website: 'www.precision-factory.com',
    contact: {
      phone: '023-88888888',
      email: 'contact@precision.com'
    },
    capabilities: ['CNC加工', '精密磨削', '电火花加工', '线切割'],
    equipment: [
      '五轴加工中心 x 5',
      '数控车床 x 10',
      '精密磨床 x 8',
      '三坐标测量仪 x 2'
    ],
    certifications: ['ISO9001', 'ISO14001', '高新技术企业']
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
          <Card className="mb-8 overflow-hidden shadow-lg">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-32 relative">
              <div className="absolute -bottom-12 left-8">
                <div className="w-24 h-24 bg-white rounded-lg shadow-md p-1">
                   <ImageWithFallback 
                      src={enterprise.logo} 
                      alt={enterprise.name}
                      className="w-full h-full object-cover rounded"
                    />
                </div>
              </div>
            </div>
            <CardContent className="pt-16 pb-8 px-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
                    {enterprise.name}
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                      <Star className="w-3 h-3 mr-1 fill-yellow-500 text-yellow-500" />
                      {enterprise.rating}
                    </Badge>
                  </h1>
                  <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {enterprise.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      已完成 {enterprise.projects} 个项目
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline">关注企业</Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">联系合作</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-lg font-bold mb-3">企业简介</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {enterprise.description}
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-3">核心能力</h2>
                    <div className="flex flex-wrap gap-2">
                      {enterprise.capabilities.map((cap, index) => (
                        <Badge key={index} variant="outline" className="px-3 py-1">
                          {cap}
                        </Badge>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold mb-3">主要设备</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {enterprise.equipment.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-700 bg-gray-50 p-2 rounded">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-gray-50 border-gray-100 shadow-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{enterprise.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{enterprise.contact.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Globe className="w-4 h-4" />
                        <span>{enterprise.website}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">资质认证</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {enterprise.certifications.map((cert, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                            <Award className="w-4 h-4 text-orange-500" />
                            {cert}
                          </li>
                        ))}
                      </ul>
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
