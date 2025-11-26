import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, DollarSign, TrendingUp, Filter } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function FinancePage() {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('default');
  const [filterType, setFilterType] = useState('all');

  const financialCompanies = [
    {
      id: 1,
      name: '中国工商银行奉节支行',
      logo: 'https://images.unsplash.com/photo-1553801613-9b225d58f429?w=300',
      description: '提供全方位金融服务，包括企业贷款、供应链金融、投资理财等业务',
      services: ['企业贷款', '供应链金融', '投资理财'],
      rating: 4.8
    },
    {
      id: 2,
      name: '中国建设银行奉节支行',
      logo: 'https://images.unsplash.com/photo-1553801613-9b225d58f429?w=300',
      description: '专注于企业金融服务，提供项目融资、贸易融资等专业服务',
      services: ['项目融资', '贸易融资', '票据业务'],
      rating: 4.7
    },
    {
      id: 3,
      name: '中国农业银行奉节支行',
      logo: 'https://images.unsplash.com/photo-1553801613-9b225d58f429?w=300',
      description: '支持三农和小微企业发展，提供优惠贷款和金融服务',
      services: ['小微贷款', '三农金融', '普惠金融'],
      rating: 4.6
    }
  ];

  const financialServices = [
    {
      icon: DollarSign,
      title: '企业融资服务',
      description: '为园区企业提供信用贷款、抵押贷款、供应链金融等多种融资方案'
    },
    {
      icon: TrendingUp,
      title: '投资咨询服务',
      description: '专业的投资顾问团队，为企业提供投资规划和财务咨询服务'
    },
    {
      icon: Building2,
      title: '政策性担保',
      description: '政府支持的担保服务，降低企业融资门槛，提高融资成功率'
    }
  ];

  const financialProducts = [
    {
      id: 1,
      name: '企业信用贷',
      bank: '工商银行',
      type: 'loan',
      rate: '4.5%',
      amount: '50-500万',
      period: '1-3年',
      requirement: '企业成立满1年，有良好信用记录',
      status: '热门'
    },
    {
      id: 2,
      name: '供应链金融',
      bank: '建设银行',
      type: 'supply',
      rate: '4.8%',
      amount: '100-1000万',
      period: '6个月-2年',
      requirement: '有稳定的供应链关系',
      status: '推荐'
    },
    {
      id: 3,
      name: '科技创新贷',
      bank: '农业银行',
      type: 'innovation',
      rate: '4.2%',
      amount: '30-300万',
      period: '1-5年',
      requirement: '科技型企业，有研发投入',
      status: '新品'
    },
    {
      id: 4,
      name: '设备融资租赁',
      bank: '工商银行',
      type: 'lease',
      rate: '5.0%',
      amount: '50-1000万',
      period: '1-5年',
      requirement: '用于购买生产设备',
      status: ''
    },
    {
      id: 5,
      name: '出口贸易融资',
      bank: '建设银行',
      type: 'trade',
      rate: '4.6%',
      amount: '100-2000万',
      period: '3个月-1年',
      requirement: '有出口业务的企业',
      status: ''
    }
  ];

  const filteredProducts = financialProducts.filter(product => 
    filterType === 'all' || product.type === filterType
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">金融信息服务</h1>
          <p className="text-gray-600">为园区企业提供全方位的金融服务支持</p>
        </motion.div>

        {/* Financial Companies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="mb-6">金融企业展示</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {financialCompanies.map((company, index) => (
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
                      <Badge variant="secondary">{company.rating} ⭐</Badge>
                    </div>
                    <h3 className="mb-2">{company.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{company.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {company.services.map((service, idx) => (
                        <Badge key={idx} variant="outline">{service}</Badge>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => navigate(`/finance/company/${company.id}`)}
                    >
                      了解详情
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Financial Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="mb-6">金融服务介绍</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {financialServices.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-white rounded-lg shadow-md"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enterprise Demands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-12"
        >
          <h2 className="mb-6">企业需求</h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>企业名称</TableHead>
                      <TableHead>需求金额</TableHead>
                      <TableHead>需求类型</TableHead>
                      <TableHead>资金用途</TableHead>
                      <TableHead>期望利率</TableHead>
                      <TableHead>期望期限</TableHead>
                      <TableHead>联系人</TableHead>
                      <TableHead>联系电话</TableHead>
                      <TableHead>详细描述</TableHead>
                      <TableHead>附件</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆科技创新有限公司</TableCell>
                      <TableCell className="text-blue-600">300万</TableCell>
                      <TableCell>
                        <Badge variant="outline">贷款</Badge>
                      </TableCell>
                      <TableCell>研发设备采购</TableCell>
                      <TableCell>4.0%-4.5%</TableCell>
                      <TableCell>3年</TableCell>
                      <TableCell>张经理</TableCell>
                      <TableCell>138****5678</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          公司计划引进新型研发设备，提升产品技术水平，需要资金支持
                        </p>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="text-blue-600"
                          onClick={() => navigate('/finance/demand/1')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">奉节智能制造企业</TableCell>
                      <TableCell className="text-blue-600">500万</TableCell>
                      <TableCell>
                        <Badge variant="outline">担保</Badge>
                      </TableCell>
                      <TableCell>扩大生产规模</TableCell>
                      <TableCell>4.2%-4.8%</TableCell>
                      <TableCell>5年</TableCell>
                      <TableCell>李总</TableCell>
                      <TableCell>139****1234</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          企业发展迅速，需要扩建厂房和增加生产线，寻求担保支持
                        </p>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="text-blue-600"
                          onClick={() => navigate('/finance/demand/2')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆新材料科技公司</TableCell>
                      <TableCell className="text-blue-600">200万</TableCell>
                      <TableCell>
                        <Badge variant="outline">咨询</Badge>
                      </TableCell>
                      <TableCell>融资方案咨询</TableCell>
                      <TableCell>-</TableCell>
                      <TableCell>-</TableCell>
                      <TableCell>王女士</TableCell>
                      <TableCell>137****9876</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          公司处于快速发展期，希望获得专业的融资规划和财务咨询服务
                        </p>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="text-blue-600"
                          onClick={() => navigate('/finance/demand/3')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">奉节绿色农业发展公司</TableCell>
                      <TableCell className="text-blue-600">150万</TableCell>
                      <TableCell>
                        <Badge variant="outline">贷款</Badge>
                      </TableCell>
                      <TableCell>农业设施建设</TableCell>
                      <TableCell>3.8%-4.2%</TableCell>
                      <TableCell>2年</TableCell>
                      <TableCell>刘总</TableCell>
                      <TableCell>136****5432</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          建设现代化农业设施，发展绿色有机农业，需要低息贷款支持
                        </p>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="text-blue-600"
                          onClick={() => navigate('/finance/demand/4')}
                        >
                          查看
                        </Button>
                      </TableCell>
                    </motion.tr>
                    <motion.tr whileHover={{ backgroundColor: '#F9FAFB' }}>
                      <TableCell className="font-medium">重庆电子商务有限公司</TableCell>
                      <TableCell className="text-blue-600">400万</TableCell>
                      <TableCell>
                        <Badge variant="outline">贷款</Badge>
                      </TableCell>
                      <TableCell>平台升级改造</TableCell>
                      <TableCell>4.3%-4.7%</TableCell>
                      <TableCell>4年</TableCell>
                      <TableCell>陈经理</TableCell>
                      <TableCell>135****7890</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          电商平台需要技术升级和市场拓展，申请流动资金贷款
                        </p>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="text-blue-600"
                          onClick={() => navigate('/finance/demand/5')}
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

        {/* Financial Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="mb-6">金融产品信息</h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              {/* Filters */}
              <div className="flex gap-4 mb-6">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="产品类型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部类型</SelectItem>
                    <SelectItem value="loan">信用贷款</SelectItem>
                    <SelectItem value="supply">供应链金融</SelectItem>
                    <SelectItem value="innovation">科技创新</SelectItem>
                    <SelectItem value="lease">融资租赁</SelectItem>
                    <SelectItem value="trade">贸易融资</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="排序方式" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">默认排序</SelectItem>
                    <SelectItem value="rate">按利率排序</SelectItem>
                    <SelectItem value="amount">按额度排序</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Products Table */}
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>产品名称</TableHead>
                      <TableHead>合作银行</TableHead>
                      <TableHead>利率</TableHead>
                      <TableHead>额度范围</TableHead>
                      <TableHead>贷款期限</TableHead>
                      <TableHead>申请要求</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <motion.tr
                        key={product.id}
                        whileHover={{ backgroundColor: '#F9FAFB' }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {product.name}
                            {product.status && (
                              <Badge variant="secondary" className="text-xs">
                                {product.status}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{product.bank}</TableCell>
                        <TableCell className="text-blue-600">{product.rate}</TableCell>
                        <TableCell>{product.amount}</TableCell>
                        <TableCell>{product.period}</TableCell>
                        <TableCell className="max-w-xs">
                          <p className="text-sm text-gray-600 line-clamp-2">{product.requirement}</p>
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => navigate(`/finance/product/${product.id}`)}
                          >
                            申请
                          </Button>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
