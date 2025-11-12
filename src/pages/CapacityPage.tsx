import { useState } from 'react';
import { motion } from 'motion/react';
import { Factory, Users, MapPin, TrendingUp, Play } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CapacityPage() {
  const factories = [
    {
      id: 1,
      name: '智能制造工厂',
      image: 'https://images.unsplash.com/photo-1680595848057-66631ee6fd1f?w=600',
      employees: 200,
      area: '5000㎡',
      location: '奉节工业园区A区',
      services: ['注塑成型', '组装加工', 'CNC加工'],
      capacity: '月产能50万件',
      rating: 4.8
    },
    {
      id: 2,
      name: '精密加工中心',
      image: 'https://images.unsplash.com/photo-1680595848057-66631ee6fd1f?w=600',
      employees: 150,
      area: '3000㎡',
      location: '奉节工业园区B区',
      services: ['精密加工', '表面处理', '质量检测'],
      capacity: '月产能30万件',
      rating: 4.7
    }
  ];

  const newEnterprises = [
    { name: '新材料科技', industry: '新材料', joinDate: '2025-10-10' },
    { name: '智能装备', industry: '智能制造', joinDate: '2025-10-08' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">产能共享</h1>
          <p className="text-gray-600">共享闲置产能，提高资源利用效率</p>
        </motion.div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="发货地区" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chongqing">重庆</SelectItem>
                  <SelectItem value="fengjie">奉节</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="加工方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="injection">注塑</SelectItem>
                  <SelectItem value="cnc">CNC加工</SelectItem>
                  <SelectItem value="assembly">组装</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="工厂人数" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-50">0-50人</SelectItem>
                  <SelectItem value="50-200">50-200人</SelectItem>
                  <SelectItem value="200+">200人以上</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-blue-600 hover:bg-blue-700">搜索</Button>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              发布产能信息
            </Button>
          </CardContent>
        </Card>

        {/* Factory List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {factories.map((factory) => (
            <motion.div
              key={factory.id}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <Card className="shadow-lg h-full">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <ImageWithFallback 
                    src={factory.image} 
                    alt={factory.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-white text-gray-800">
                    {factory.rating} ⭐
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle>{factory.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {factory.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <p className="text-sm">{factory.employees}人</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Factory className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <p className="text-sm">{factory.area}</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <p className="text-sm text-xs">{factory.capacity}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {factory.services.map((service, idx) => (
                      <Badge key={idx} variant="outline">{service}</Badge>
                    ))}
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    查看详情
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* New Enterprises */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="mb-6">最新入驻企业</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newEnterprises.map((enterprise, idx) => (
              <Card key={idx} className="shadow-md">
                <CardContent className="pt-6">
                  <h4 className="mb-2">{enterprise.name}</h4>
                  <p className="text-sm text-gray-600 mb-1">行业：{enterprise.industry}</p>
                  <p className="text-sm text-gray-500">入驻时间：{enterprise.joinDate}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}