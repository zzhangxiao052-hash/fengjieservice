import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Users, Factory, TrendingUp, CheckCircle, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function FactoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const factory = {
    id: Number(id),
    name: '智能制造工厂',
    image: 'https://images.unsplash.com/photo-1680595848057-66631ee6fd1f?w=600',
    description: '本工厂拥有先进的自动化生产线和专业的研发团队，专注于精密零部件的加工与制造。我们致力于为客户提供高质量的产品和高效的产能共享服务。',
    location: '奉节工业园区A区',
    employees: 200,
    area: '5000㎡',
    capacity: '月产能50万件',
    rating: 4.8,
    services: ['注塑成型', '组装加工', 'CNC加工', '模具设计'],
    equipment: [
      { name: '五轴加工中心', count: '10台' },
      { name: '注塑机', count: '20台' },
      { name: '自动化组装线', count: '5条' },
      { name: '三坐标测量仪', count: '2台' }
    ],
    certifications: ['ISO9001', 'ISO14001', 'IATF16949'],
    contact: {
      person: '王厂长',
      phone: '13800138000',
      email: 'factory@example.com'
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
          <Card className="mb-8 overflow-hidden shadow-lg">
            <div className="h-64 relative">
              <ImageWithFallback 
                src={factory.image} 
                alt={factory.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex justify-between items-end">
                  <div className="text-white">
                    <h1 className="text-3xl font-bold mb-2">{factory.name}</h1>
                    <div className="flex items-center gap-4 text-gray-200">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {factory.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {factory.employees}人
                      </span>
                    </div>
                  </div>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    联系合作
                  </Button>
                </div>
              </div>
            </div>
            
            <CardContent className="pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-xl font-bold mb-4">工厂简介</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {factory.description}
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">主要设备</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {factory.equipment.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-100">
                          <span className="text-gray-700 font-medium">{item.name}</span>
                          <span className="text-blue-600 font-bold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">加工服务</h2>
                    <div className="flex flex-wrap gap-2">
                      {factory.services.map((service, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-blue-50 border-blue-100">
                    <CardHeader>
                      <CardTitle className="text-lg text-blue-900">产能概况</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Factory className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-blue-700">厂房面积</p>
                          <p className="font-bold text-blue-900">{factory.area}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-blue-700">月产能</p>
                          <p className="font-bold text-blue-900">{factory.capacity}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">资质认证</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {factory.certifications.map((cert, index) => (
                          <li key={index} className="flex items-center gap-2 text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {cert}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{factory.contact.person}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{factory.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{factory.contact.email}</span>
                      </div>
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
