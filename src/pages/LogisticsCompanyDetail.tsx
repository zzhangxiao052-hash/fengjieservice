import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Phone, Truck, Star, Shield, Clock, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function LogisticsCompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const company = {
    id: Number(id),
    name: '顺丰速运',
    logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300',
    description: '国内领先的快递物流综合服务商，提供快递、仓储、配送等全方位服务。以"快速、安全、准时"的服务理念，为客户提供优质的物流体验。',
    address: '奉节县物流园区A区',
    contact: '400-111-1111',
    website: 'www.sf-express.com',
    rating: 4.8,
    services: ['快递服务', '仓储服务', '冷链物流', '国际货运'],
    routes: ['奉节-重庆', '奉节-成都', '奉节-武汉', '全国主要城市'],
    capabilities: [
      { label: '运输车辆', value: '50+' },
      { label: '仓储面积', value: '2000㎡' },
      { label: '日处理量', value: '10000+' }
    ],
    features: [
      { icon: Clock, title: '时效保证', desc: '准时送达，超时赔付' },
      { icon: Shield, title: '安全保障', desc: '全程监控，货物保险' },
      { icon: Globe, title: '网络覆盖', desc: '全国网点，通达全球' }
    ]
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
            <div className="h-48 bg-slate-800 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-700 opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 flex items-end w-full">
                <div className="bg-white p-2 rounded-lg shadow-lg mr-6">
                  <ImageWithFallback 
                    src={company.logo} 
                    alt={company.name}
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
                <div className="text-white mb-2 flex-1">
                  <div className="flex justify-between items-end">
                    <div>
                      <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                      <div className="flex items-center gap-4 text-slate-300">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {company.address}
                        </span>
                        <span className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          {company.rating}
                        </span>
                      </div>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      联系咨询
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <CardContent className="pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-xl font-bold mb-4">公司简介</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {company.description}
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">服务优势</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {company.features.map((feature, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg text-center">
                          <feature.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                          <p className="text-xs text-gray-500">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">主营线路</h2>
                    <div className="flex flex-wrap gap-2">
                      {company.routes.map((route, index) => (
                        <Badge key={index} variant="outline" className="px-3 py-1 text-sm flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          {route}
                        </Badge>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-gray-50 border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-lg">运力概况</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {company.capabilities.map((cap, index) => (
                        <div key={index} className="flex justify-between items-center border-b border-gray-200 last:border-0 pb-2 last:pb-0">
                          <span className="text-gray-600">{cap.label}</span>
                          <span className="font-semibold text-gray-900">{cap.value}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-lg">{company.contact}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Globe className="w-5 h-5 text-blue-600" />
                        <span>{company.website}</span>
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
