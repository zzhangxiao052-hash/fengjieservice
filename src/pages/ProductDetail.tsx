import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Tag, ShoppingCart, Star, Share2, MessageCircle, Building2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const product = {
    id: Number(id),
    name: '奉节脐橙',
    price: '68.00',
    unit: '箱',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600',
    category: '农特产品',
    company: '奉节县生态农业有限公司',
    rating: 4.9,
    sales: 12000,
    description: '奉节脐橙，中国地理标志产品。果形端正，色泽橙红，皮薄肉嫩，汁多味浓，酸甜适度，脆嫩化渣，无核少络。',
    specs: [
      { name: '规格', value: '5kg/箱' },
      { name: '产地', value: '重庆市奉节县' },
      { name: '保质期', value: '30天' },
      { name: '储存方式', value: '常温/冷藏' }
    ],
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600',
      'https://images.unsplash.com/photo-1582979512210-99b6a53385f9?w=600',
      'https://images.unsplash.com/photo-1596363505729-4190a9506133?w=600'
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Product Images */}
                <div className="p-6 bg-white">
                  <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-gray-100">
                    <ImageWithFallback 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {product.images.map((img, index) => (
                      <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:ring-2 ring-blue-500 transition-all">
                        <ImageWithFallback 
                          src={img} 
                          alt={`${product.name}-${index}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-8 bg-gray-50 flex flex-col">
                  <div className="mb-auto">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 border-orange-200">
                        {product.category}
                      </Badge>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <Share2 className="w-5 h-5 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                    
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                    
                    <div className="flex items-end gap-2 mb-6">
                      <span className="text-3xl font-bold text-red-600">¥{product.price}</span>
                      <span className="text-gray-500 mb-1">/{product.unit}</span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        {product.rating} 评分
                      </span>
                      <span>月销 {product.sales}+</span>
                      <span>库存充足</span>
                    </div>

                    <div className="space-y-4 mb-8">
                      <h3 className="font-medium text-gray-900">商品参数</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {product.specs.map((spec, index) => (
                          <div key={index} className="flex text-sm">
                            <span className="text-gray-500 w-20">{spec.name}</span>
                            <span className="text-gray-900">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{product.company}</p>
                        <p className="text-xs text-gray-500">信誉极好 | 官方认证</p>
                      </div>
                      <Button variant="outline" size="sm" className="ml-auto">
                        进店逛逛
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" size="lg" className="w-full">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        联系商家
                      </Button>
                      <Button size="lg" className="w-full bg-red-600 hover:bg-red-700">
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        立即购买
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold mb-6">商品详情</h2>
              <div className="prose max-w-none text-gray-600">
                <p>{product.description}</p>
                <div className="mt-8 grid grid-cols-1 gap-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=1200" 
                    alt="Detail 1"
                    className="w-full rounded-lg"
                  />
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1582979512210-99b6a53385f9?w=1200" 
                    alt="Detail 2"
                    className="w-full rounded-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
