import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Building2, MapPin, Package, Weight, Box, Calendar, DollarSign, User, Phone, FileText, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function LogisticsDemandDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 模拟数据
  const demandData: Record<string, any> = {
    '1': {
      id: 1,
      companyName: '重庆电子科技公司',
      origin: '重庆市奉节县',
      destination: '北京市朝阳区',
      cargoType: '电子设备',
      weight: '5吨',
      volume: '10立方米',
      expectedShipDate: '2024-11-28',
      priceRange: '3000-3500元',
      specialRequirements: '全程冷链运输，专业包装，需要保险',
      contactName: '张经理',
      contactPhone: '138****5678',
      description: '需要运输一批精密电子设备到北京，要求全程冷链运输，有专业包装。货物价值较高，需要购买运输保险。要求物流公司有相关运输资质和经验。',
      publishDate: '2024-11-20',
      status: '进行中'
    },
    '2': {
      id: 2,
      companyName: '奉节农产品加工厂',
      origin: '重庆市奉节县',
      destination: '上海市浦东新区',
      cargoType: '农产品',
      weight: '15吨',
      volume: '30立方米',
      expectedShipDate: '2024-11-27',
      priceRange: '5000-7000元',
      specialRequirements: '冷藏车辆，温度控制在2-8℃',
      contactName: '李总',
      contactPhone: '139****1234',
      description: '运输新鲜农产品，需要冷藏车辆，保证产品新鲜度。要求车辆干净卫生，有温度监控系统，能够实时查看温度变化。',
      publishDate: '2024-11-19',
      status: '进行中'
    },
    '3': {
      id: 3,
      companyName: '重庆建材有限公司',
      origin: '重庆市奉节县',
      destination: '广州市天河区',
      cargoType: '建材',
      weight: '20吨',
      volume: '40立方米',
      expectedShipDate: '2024-12-01',
      priceRange: '6000-8000元',
      specialRequirements: '大型货车，装卸服务',
      contactName: '王女士',
      contactPhone: '137****9876',
      description: '大批量建材运输，需要大型货车，要求有装卸服务。建材包括水泥、钢材等，需要专业的装卸工具和人员。',
      publishDate: '2024-11-18',
      status: '进行中'
    },
    '4': {
      id: 4,
      companyName: '奉节医药流通公司',
      origin: '重庆市奉节县',
      destination: '成都市武侯区',
      cargoType: '医药',
      weight: '2吨',
      volume: '5立方米',
      expectedShipDate: '2024-11-26',
      priceRange: '2500-3000元',
      specialRequirements: 'GSP标准冷链车辆，温控记录',
      contactName: '刘总',
      contactPhone: '136****5432',
      description: '医药产品运输，需要符合GSP标准的冷链车辆，有温控记录。要求司机有医药运输资质，车辆定期消毒，全程温度监控并记录。',
      publishDate: '2024-11-17',
      status: '进行中'
    },
    '5': {
      id: 5,
      companyName: '重庆机械制造企业',
      origin: '重庆市奉节县',
      destination: '深圳市南山区',
      cargoType: '机械设备',
      weight: '30吨',
      volume: '50立方米',
      expectedShipDate: '2024-12-05',
      priceRange: '10000-12000元',
      specialRequirements: '专业吊装，固定加固，运输保险',
      contactName: '陈经理',
      contactPhone: '135****7890',
      description: '大型机械设备运输，需要专业吊装和固定，有保险。设备体积大、重量重，需要专业的运输方案和经验丰富的司机。要求购买足额运输保险。',
      publishDate: '2024-11-16',
      status: '进行中'
    }
  };

  const demand = demandData[id || '1'];

  if (!demand) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">需求不存在</h3>
            <p className="text-gray-600 mb-4">抱歉，您查找的需求信息不存在</p>
            <Button onClick={() => navigate('/logistics')}>返回物流页面</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/logistics')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">物流需求详情</h1>
              <p className="text-gray-600">查看企业物流需求的详细信息</p>
            </div>
            <Badge variant="secondary" className="text-sm">
              {demand.status}
            </Badge>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    基本信息
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">企业名称</label>
                      <p className="mt-1 text-base font-medium">{demand.companyName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">发布日期</label>
                      <p className="mt-1 text-base">{demand.publishDate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Transport Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    运输信息
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">出发地</label>
                        <p className="mt-1 text-base">{demand.origin}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">目的地</label>
                        <p className="mt-1 text-base">{demand.destination}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-purple-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">货物类型</label>
                        <p className="mt-1">
                          <Badge variant="outline">{demand.cargoType}</Badge>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Weight className="w-5 h-5 text-orange-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">重量</label>
                        <p className="mt-1 text-base">{demand.weight}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Box className="w-5 h-5 text-indigo-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">体积</label>
                        <p className="mt-1 text-base">{demand.volume}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <label className="text-sm font-medium text-gray-500">预计发货时间</label>
                        <p className="mt-1 text-base">{demand.expectedShipDate}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    详细描述
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{demand.description}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Special Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    特殊要求
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-amber-900">{demand.specialRequirements}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Column - Contact & Price */}
          <div className="space-y-6">
            {/* Price Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    价格信息
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500 mb-2">期望价格范围</p>
                    <p className="text-3xl font-bold text-blue-600">{demand.priceRange}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    联系方式
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">联系人</p>
                      <p className="font-medium">{demand.contactName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">联系电话</p>
                      <p className="font-medium">{demand.contactPhone}</p>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>

            {/* Action Buttons */}

          </div>
        </div>
      </div>
    </div>
  );
}
