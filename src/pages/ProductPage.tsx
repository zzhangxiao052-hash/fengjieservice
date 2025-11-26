import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, ArrowUpDown, MessageSquare, Building2, Factory, Tag, User, Phone, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProductPage() {
  const [sortBy, setSortBy] = useState('inquiry');
  const [selectedSupply, setSelectedSupply] = useState(null);
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: '工业铝型材',
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600',
      company: '铝材加工厂',
      minOrder: '100kg',
      priceRange: '¥25-35/kg',
      inquiryCount: 45,
      description: '优质6063铝型材，可定制规格',
      specifications: ['6063-T5', '可定制长度', '表面氧化处理']
    },
    {
      id: 2,
      name: '塑料制品',
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600',
      company: '塑料制品有限公司',
      minOrder: '1000件',
      priceRange: '¥2-5/件',
      inquiryCount: 32,
      description: '各类塑料注塑件，支持开模定制',
      specifications: ['ABS材质', '定制开模', '多色可选']
    }
  ];

  const productSupplies = [
    {
      id: 1,
      materialName: '高强度合金钢',
      factoryName: '重庆钢铁股份有限公司',
      industryType: '重工业',
      quantity: '100吨',
      contactPerson: '王经理',
      contactPhone: '139****1234',
      materialDescription: '用于桥梁和大型机械制造的高强度合金钢，符合国家标准，提供质检报告。',
      materialTags: ['合金钢', '高强度', '桥梁', '机械'],
    },
    {
      id: 2,
      materialName: '环保型塑料颗粒',
      factoryName: '绿色塑业有限公司',
      industryType: '轻工业',
      quantity: '50吨',
      contactPerson: '李先生',
      contactPhone: '138****5678',
      materialDescription: '可降解环保型塑料颗粒，适用于食品包装和一次性餐具生产，通过欧盟环保认证。',
      materialTags: ['塑料颗粒', '环保', '可降解', '食品包装'],
    },
    {
      id: 3,
      materialName: '精密陶瓷部件',
      factoryName: '先进陶瓷技术公司',
      industryType: '高科技',
      quantity: '10000件',
      contactPerson: '赵工程师',
      contactPhone: '137****8765',
      materialDescription: '用于电子设备和医疗器械的精密陶瓷部件，精度高，耐高温，绝缘性好。',
      materialTags: ['陶瓷', '精密', '电子设备', '医疗器0械'],
    },
    {
      id: 4,
      materialName: '高性能碳纤维',
      factoryName: '中复神鹰碳纤维股份有限公司',
      industryType: '新材料',
      quantity: '500kg',
      contactPerson: '孙总',
      contactPhone: '136****9876',
      materialDescription: '航空航天级高性能碳纤维，轻质高强，耐腐蚀，广泛应用于复合材料制造。',
      materialTags: ['碳纤维', '高性能', '航空航天', '复合材料'],
    },
  ];

  const handleViewDetails = (supply) => {
    setSelectedSupply(supply);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">产品供应</h1>
          <p className="text-gray-600">优质产品供应，满足您的采购需求</p>
        </motion.div>

        {/* Controls */}
        <Card className="shadow-lg mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="排序方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inquiry">按询价次数</SelectItem>
                  <SelectItem value="price">按价格</SelectItem>
                  <SelectItem value="time">按发布时间</SelectItem>
                </SelectContent>
              </Select>

            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">总询价次数</p>
                <h2 className="text-blue-600">1,245</h2>
              </div>
              <MessageSquare className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">产品总数</p>
                <h2 className="text-blue-600">156</h2>
              </div>
              <Package className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">供应商数量</p>
                <h2 className="text-blue-600">89</h2>
              </div>
              <Building2 className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <Card className="shadow-lg h-full">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <ImageWithFallback 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-blue-600">
                    询价 {product.inquiryCount}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.company}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.specifications.map((spec, idx) => (
                      <Badge key={idx} variant="outline">{spec}</Badge>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <p className="text-sm text-gray-600">价格区间</p>
                      <p className="text-blue-600">{product.priceRange}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">起订量</p>
                      <p>{product.minOrder}</p>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    立即询价
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Related Product Supply Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="mb-6 text-2xl font-bold">相关产品供应推荐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productSupplies.map((supply) => (
              <motion.div
                key={supply.id}
                whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                className="cursor-pointer"
                onClick={() => navigate(`/product/${supply.id}`)}
              >
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg">{supply.materialName}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Factory className="w-4 h-4 text-gray-500" />
                      {supply.factoryName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Package className="w-4 h-4" />
                      <span>数量：{supply.quantity}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Tag className="w-4 h-4" />
                      <span>行业：{supply.industryType}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {supply.materialTags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Supply Details Dialog */}
        <Dialog open={!!selectedSupply} onOpenChange={() => setSelectedSupply(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedSupply?.materialName} 详情</DialogTitle>
              <DialogDescription>
                查看 {selectedSupply?.materialName} 的详细信息
              </DialogDescription>
            </DialogHeader>
            {selectedSupply && (
              <div className="space-y-4">
                <div>
                  <Label>材料名称</Label>
                  <p className="text-sm mt-1">{selectedSupply.materialName}</p>
                </div>
                <div>
                  <Label>工厂名称</Label>
                  <p className="text-sm mt-1">{selectedSupply.factoryName}</p>
                </div>
                <div>
                  <Label>工业类型</Label>
                  <p className="text-sm mt-1">{selectedSupply.industryType}</p>
                </div>
                <div>
                  <Label>需求数量</Label>
                  <p className="text-sm mt-1">{selectedSupply.quantity}</p>
                </div>
                <div>
                  <Label>联系人</Label>
                  <p className="text-sm mt-1 flex items-center gap-1"><User className="w-4 h-4" /> {selectedSupply.contactPerson}</p>
                </div>
                <div>
                  <Label>联系电话</Label>
                  <p className="text-sm mt-1 flex items-center gap-1"><Phone className="w-4 h-4" /> {selectedSupply.contactPhone}</p>
                </div>
                <div>
                  <Label>材料描述</Label>
                  <p className="text-sm mt-1">{selectedSupply.materialDescription}</p>
                </div>
                <div>
                  <Label>材料标签</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedSupply.materialTags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
