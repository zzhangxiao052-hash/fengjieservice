import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Clock, Eye, MessageSquare, Filter, ArrowUpDown } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export function ProcurementPage() {
  const [sortBy, setSortBy] = useState('views');

  const procurements = [
    {
      id: 1,
      title: '电子元器件采购',
      company: '智能科技有限公司',
      category: '电子产品',
      quantity: '1000件',
      budget: '10-15万',
      deadline: '2025-10-25',
      publishDate: '2025-10-15',
      views: 256,
      quotes: 12,
      timeLeft: '9天',
      status: '询价中',
      requirements: '需要高质量的电阻、电容等电子元器件',
      location: '重庆奉节',
      invoiceType: '增值税专用发票'
    },
    {
      id: 2,
      title: '包装材料采购',
      company: '新材料研发中心',
      category: '包装材料',
      quantity: '5000个',
      budget: '5-8万',
      deadline: '2025-10-30',
      publishDate: '2025-10-14',
      views: 189,
      quotes: 8,
      timeLeft: '14天',
      status: '询价中',
      requirements: '环保纸箱，规格：40*30*25cm',
      location: '重庆奉节',
      invoiceType: '增值税普通发票'
    }
  ];

  const materials = [
    { name: '电阻', brand: '不限', specification: '1KΩ', quantity: '500', unit: '件' },
    { name: '电容', brand: '不限', specification: '10μF', quantity: '500', unit: '件' }
  ];

  const relatedProcurements = [
    { title: '电子配件采购', company: 'ABC公司', deadline: '2025-11-01' },
    { title: '工业原料采购', company: 'XYZ公司', deadline: '2025-11-05' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">采购寻源</h1>
          <p className="text-gray-600">发布采购需求，快速找到优质供应商</p>
        </motion.div>

        {/* Filters and Sorting */}
        <Card className="shadow-lg mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="排序方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="views">按访问次数</SelectItem>
                  <SelectItem value="quotes">按报价次数</SelectItem>
                  <SelectItem value="time">按发布时间</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-blue-600 hover:bg-blue-700">
                发布采购需求
              </Button>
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
                <p className="text-gray-600 mb-1">今日询价</p>
                <h2 className="text-blue-600">24</h2>
              </div>
              <ShoppingCart className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">今日报价</p>
                <h2 className="text-blue-600">156</h2>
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
                <p className="text-gray-600 mb-1">历史总计</p>
                <h2 className="text-blue-600">2,458</h2>
              </div>
              <ArrowUpDown className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
        </div>

        {/* Procurement List */}
        <div className="space-y-6">
          {procurements.map((procurement) => (
            <motion.div
              key={procurement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle>{procurement.title}</CardTitle>
                        <Badge variant="default" className="bg-green-600">
                          {procurement.status}
                        </Badge>
                      </div>
                      <CardDescription>{procurement.company}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                        <Clock className="w-4 h-4" />
                        剩余 {procurement.timeLeft}
                      </div>
                      <p className="text-sm text-gray-500">截止：{procurement.deadline}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">采购类别</p>
                      <p className="mt-1">{procurement.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">采购数量</p>
                      <p className="mt-1">{procurement.quantity}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">预算范围</p>
                      <p className="mt-1 text-blue-600">{procurement.budget}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">交货地点</p>
                      <p className="mt-1">{procurement.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      浏览 {procurement.views}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      已报价 {procurement.quotes}
                    </div>
                    <div>发布时间：{procurement.publishDate}</div>
                  </div>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">查看详情</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>{procurement.title}</DialogTitle>
                          <DialogDescription>查看采购详情并提交报价</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          {/* Basic Info */}
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">基础信息</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>采购标题</Label>
                                  <p className="text-sm mt-1">{procurement.title}</p>
                                </div>
                                <div>
                                  <Label>发布企业</Label>
                                  <p className="text-sm mt-1">{procurement.company}</p>
                                </div>
                                <div>
                                  <Label>询价时间</Label>
                                  <p className="text-sm mt-1">{procurement.publishDate}</p>
                                </div>
                                <div>
                                  <Label>截止时间</Label>
                                  <p className="text-sm mt-1">{procurement.deadline}</p>
                                </div>
                                <div>
                                  <Label>交货地点</Label>
                                  <p className="text-sm mt-1">{procurement.location}</p>
                                </div>
                                <div>
                                  <Label>发票类型</Label>
                                  <p className="text-sm mt-1">{procurement.invoiceType}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Material List */}
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">物料清单</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>物料名称</TableHead>
                                    <TableHead>品牌</TableHead>
                                    <TableHead>规格</TableHead>
                                    <TableHead>数量</TableHead>
                                    <TableHead>单位</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {materials.map((material, idx) => (
                                    <TableRow key={idx}>
                                      <TableCell>{material.name}</TableCell>
                                      <TableCell>{material.brand}</TableCell>
                                      <TableCell>{material.specification}</TableCell>
                                      <TableCell>{material.quantity}</TableCell>
                                      <TableCell>{material.unit}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </CardContent>
                          </Card>

                          {/* Quote Form */}
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">立即报价</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <form className="space-y-4">
                                {materials.map((material, idx) => (
                                  <div key={idx} className="grid grid-cols-3 gap-4 items-end">
                                    <div className="space-y-2">
                                      <Label>{material.name}</Label>
                                      <Input value={`${material.specification} (${material.quantity}${material.unit})`} disabled />
                                    </div>
                                    <div className="space-y-2">
                                      <Label>单价（元）</Label>
                                      <Input type="number" placeholder="输入单价" />
                                    </div>
                                    <div className="space-y-2">
                                      <Label>小计</Label>
                                      <Input value="0.00" disabled />
                                    </div>
                                  </div>
                                ))}
                                <div className="space-y-2">
                                  <Label>报价说明</Label>
                                  <Textarea placeholder="请输入报价说明、交货期等信息..." rows={3} />
                                </div>
                                <div className="space-y-2">
                                  <Label>联系方式</Label>
                                  <Input placeholder="请输入联系电话" />
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t">
                                  <div className="text-lg">
                                    总计：<span className="text-blue-600">¥0.00</span>
                                  </div>
                                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                                    提交报价
                                  </Button>
                                </div>
                              </form>
                            </CardContent>
                          </Card>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      立即报价
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Related Procurements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <h2 className="mb-6">相关采购推荐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProcurements.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
              >
                <Card className="shadow-md">
                  <CardContent className="pt-6">
                    <h4 className="mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{item.company}</p>
                    <p className="text-sm text-gray-500">截止时间：{item.deadline}</p>
                    <Button variant="outline" className="w-full mt-4">
                      查看详情
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
