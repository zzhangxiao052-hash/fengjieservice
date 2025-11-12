import { motion } from 'motion/react';
import { Store, FileText, Award, Phone, Mail, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function CloudStorePage() {
  const storeInfo = {
    name: '智能科技有限公司',
    license: '91500000MA5XXXXX',
    registeredCapital: '1000万元',
    legalPerson: '张三',
    establishDate: '2020-05-15',
    businessScope: '电子产品研发、生产、销售；软件开发；技术服务',
    address: '重庆市奉节县工业园区A区',
    phone: '023-12345678',
    email: 'contact@company.com',
    certificates: ['ISO9001质量管理体系认证', '高新技术企业认证', '安全生产许可证']
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">云商店铺</h1>
          <p className="text-gray-600">企业信息展示与在线商铺</p>
        </motion.div>

        {/* Store Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Store className="w-12 h-12 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="mb-2">{storeInfo.name}</h2>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">
                      <Award className="w-3 h-3 mr-1" />
                      认证企业
                    </Badge>
                    <Badge variant="outline">高新技术企业</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      {storeInfo.phone}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      {storeInfo.email}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {storeInfo.address}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Business License */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="h-full"
          >
            <Card className="shadow-lg h-full flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  营业执照信息
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="h-full flex items-end justify-center p-6">
                  <img src="/placeholder.svg" alt="营业执照" className="w-full object-contain rounded-md" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="h-full"
          >
            <Card className="shadow-lg h-full flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  资质证书
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="h-full flex flex-col justify-end p-6">
                  <div className="space-y-3">
                    {storeInfo.certificates.map((cert, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-gray-50 rounded-lg flex items-center justify-between cursor-pointer"
                        onClick={() => alert(`查看证书: ${cert}`)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                            <Award className="w-6 h-6 text-blue-600" />
                          </div>
                          <span>{cert}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>企业简介</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {storeInfo.name}成立于{storeInfo.establishDate}，是一家专注于电子产品研发、
                生产和销售的高新技术企业。公司拥有先进的生产设备和专业的技术团队，
                致力于为客户提供优质的产品和服务。公司已通过ISO9001质量管理体系认证，
                产品广泛应用于智能制造、物联网等领域。我们秉承"创新、品质、服务"的经营理念，
                不断提升核心竞争力，为客户创造更大价值。
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>联系方式</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-gray-600">企业地址</Label>
                  <p className="mt-2 flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{storeInfo.address}</span>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">联系电话</Label>
                  <p className="mt-2 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>{storeInfo.phone}</span>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">电子邮箱</Label>
                  <p className="mt-2 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>{storeInfo.email}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
