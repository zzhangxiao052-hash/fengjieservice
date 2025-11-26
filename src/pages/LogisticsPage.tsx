import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Truck, Search, MapPin, Phone, Star } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function LogisticsPage() {
  const navigate = useNavigate();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const logisticsCompanies = [
    {
      id: 1,
      name: '顺丰速运',
      logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300',
      description: '国内领先的快递物流综合服务商，提供快递、仓储、配送等全方位服务',
      services: ['快递服务', '仓储服务', '冷链物流'],
      route: '全国及国际主要城市',
      rating: 4.8,
      contact: '400-111-1111',
      address: '奉节县物流园区A区'
    },
    {
      id: 2,
      name: '德邦物流',
      logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300',
      description: '专业的零担整车运输服务，提供门到门物流解决方案',
      services: ['零担运输', '整车运输', '仓储配送'],
      route: '全国主要干线及支线',
      rating: 4.6,
      contact: '400-222-2222',
      address: '奉节县物流园区B区'
    },
    {
      id: 3,
      name: '中通快递',
      logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300',
      description: '高效的快递配送服务，网络覆盖广泛，价格优惠',
      services: ['快递配送', '电商物流', '云仓服务'],
      route: '全国各省市县',
      rating: 4.5,
      contact: '400-333-3333',
      address: '奉节县物流园区C区'
    }
  ];

  const handleSearch = () => {
    if (trackingNumber.trim()) {
      // Mock search results
      setSearchResults([
        {
          time: '2025-10-16 14:30',
          location: '重庆市奉节县',
          status: '已签收',
          description: '您的快件已被本人签收，感谢使用我们的服务'
        },
        {
          time: '2025-10-16 09:15',
          location: '重庆市奉节县配送中心',
          status: '派送中',
          description: '快件正在派送中，派送员：张师傅 13800138000'
        },
        {
          time: '2025-10-15 20:00',
          location: '重庆市分拨中心',
          status: '运输中',
          description: '快件已到达重庆分拨中心'
        }
      ]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">物流信息服务</h1>
          <p className="text-gray-600">为园区企业提供高效便捷的物流服务</p>
        </motion.div>

        {/* Logistics Companies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="mb-6">物流公司展示</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {logisticsCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              >
                <Card className="h-full shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center overflow-hidden">
                        <ImageWithFallback 
                          src={company.logo} 
                          alt={company.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Badge variant="secondary">
                        <Star className="w-3 h-3 mr-1" />
                        {company.rating}
                      </Badge>
                    </div>
                    <h3 className="mb-2">{company.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{company.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {company.address}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        {company.contact}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Truck className="w-4 h-4" />
                        {company.route}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {company.services.map((service, idx) => (
                        <Badge key={idx} variant="outline">{service}</Badge>
                      ))}
                    </div>
                    
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => navigate(`/logistics/company/${company.id}`)}
                    >
                      联系咨询
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enterprise Demands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-12"
        >
          <h2 className="mb-6">企业需求</h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <div className="rounded-lg border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>企业名称</TableHead>
                      <TableHead>出发地</TableHead>
                      <TableHead>目的地</TableHead>
                      <TableHead>货物类型</TableHead>
                      <TableHead>重量</TableHead>
                      <TableHead>体积</TableHead>
                      <TableHead>预计发货时间</TableHead>
                      <TableHead>期望价格范围</TableHead>
                      <TableHead>联系人</TableHead>
                      <TableHead>联系电话</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆电子科技公司</TableCell>
                      <TableCell>重庆市奉节县</TableCell>
                      <TableCell>北京市朝阳区</TableCell>
                      <TableCell>
                        <Badge variant="outline">电子设备</Badge>
                      </TableCell>
                      <TableCell>5吨</TableCell>
                      <TableCell>10立方米</TableCell>
                      <TableCell>2024-11-28</TableCell>
                      <TableCell>3000-3500元</TableCell>
                      <TableCell>张经理</TableCell>
                      <TableCell>138****5678</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate('/logistics/demand/1')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">奉节农产品加工厂</TableCell>
                      <TableCell>重庆市奉节县</TableCell>
                      <TableCell>上海市浦东新区</TableCell>
                      <TableCell>
                        <Badge variant="outline">农产品</Badge>
                      </TableCell>
                      <TableCell>15吨</TableCell>
                      <TableCell>30立方米</TableCell>
                      <TableCell>2024-11-27</TableCell>
                      <TableCell>5000-7000元</TableCell>
                      <TableCell>李总</TableCell>
                      <TableCell>139****1234</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate('/logistics/demand/2')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆建材有限公司</TableCell>
                      <TableCell>重庆市奉节县</TableCell>
                      <TableCell>广州市天河区</TableCell>
                      <TableCell>
                        <Badge variant="outline">建材</Badge>
                      </TableCell>
                      <TableCell>20吨</TableCell>
                      <TableCell>40立方米</TableCell>
                      <TableCell>2024-12-01</TableCell>
                      <TableCell>6000-8000元</TableCell>
                      <TableCell>王女士</TableCell>
                      <TableCell>137****9876</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate('/logistics/demand/3')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">奉节医药流通公司</TableCell>
                      <TableCell>重庆市奉节县</TableCell>
                      <TableCell>成都市武侯区</TableCell>
                      <TableCell>
                        <Badge variant="outline">医药</Badge>
                      </TableCell>
                      <TableCell>2吨</TableCell>
                      <TableCell>5立方米</TableCell>
                      <TableCell>2024-11-26</TableCell>
                      <TableCell>2500-3000元</TableCell>
                      <TableCell>刘总</TableCell>
                      <TableCell>136****5432</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate('/logistics/demand/4')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆机械制造企业</TableCell>
                      <TableCell>重庆市奉节县</TableCell>
                      <TableCell>深圳市南山区</TableCell>
                      <TableCell>
                        <Badge variant="outline">机械设备</Badge>
                      </TableCell>
                      <TableCell>30吨</TableCell>
                      <TableCell>50立方米</TableCell>
                      <TableCell>2024-12-05</TableCell>
                      <TableCell>10000-12000元</TableCell>
                      <TableCell>陈经理</TableCell>
                      <TableCell>135****7890</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate('/logistics/demand/5')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logistics Service Publishing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="mb-6">物流申请</h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>服务名称</Label>
                    <Input placeholder="如：快递服务、仓储服务" />
                  </div>
                  <div className="space-y-2">
                    <Label>运输路线</Label>
                    <Input placeholder="如：奉节县到重庆市" />
                  </div>
                  <div className="space-y-2">
                    <Label>运输能力</Label>
                    <Input placeholder="如：5吨、10立方米" />
                  </div>
                  <div className="space-y-2">
                    <Label>价格</Label>
                    <Input placeholder="如：100元/吨" />
                  </div>
                  <div className="space-y-2">
                    <Label>联系人</Label>
                    <Input placeholder="联系人姓名" />
                  </div>
                  <div className="space-y-2">
                    <Label>联系电话</Label>
                    <Input placeholder="联系电话" />
                  </div>
                  <div className="space-y-2">
                    <Label>地址</Label>
                    <Input placeholder="请输入详细地址" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>服务描述</Label>
                  <Textarea 
                    placeholder="请详细描述您的物流申请..." 
                    rows={4}
                  />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  提交申请
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logistics Tracking */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="mb-6">物流查询</h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <div className="flex gap-4 mb-6">
                <Input 
                  placeholder="请输入运单号进行查询..." 
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1"
                />
                <Button 
                  onClick={handleSearch}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Search className="w-4 h-4 mr-2" />
                  查询
                </Button>
              </div>

              {searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <h3>物流跟踪信息</h3>
                  </div>
                  
                  <div className="relative pl-8 space-y-6">
                    {searchResults.map((result, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="relative"
                      >
                        <div className="absolute -left-8 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow" />
                        {index < searchResults.length - 1 && (
                          <div className="absolute -left-6 top-4 w-0.5 h-full bg-gray-300" />
                        )}
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <Badge 
                              variant={index === 0 ? 'default' : 'secondary'}
                              className={index === 0 ? 'bg-green-600' : ''}
                            >
                              {result.status}
                            </Badge>
                            <span className="text-sm text-gray-500">{result.time}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{result.location}</p>
                          <p className="text-sm text-gray-700">{result.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {searchResults.length === 0 && trackingNumber && (
                <div className="text-center py-12 text-gray-500">
                  <Truck className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>请输入运单号进行查询</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}