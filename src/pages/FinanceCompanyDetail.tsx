import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Globe,
  Award,
  ShieldCheck,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function FinanceCompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - in a real app this would come from an API based on the ID
  const company = {
    id: Number(id),
    name: "中国工商银行奉节支行",
    logo: "https://images.unsplash.com/photo-1553801613-9b225d58f429?w=300",
    description:
      "中国工商银行奉节支行致力于为园区企业提供全方位的金融服务支持。我们拥有专业的金融服务团队，为企业量身定制融资方案，助力企业快速发展。",
    address: "重庆市奉节县西部新区",
    phone: "023-56565656",
    website: "www.icbc.com.cn",
    rating: 4.8,
    services: ["企业贷款", "供应链金融", "投资理财", "跨境结算", "票据业务"],
    features: [
      { title: "快速审批", desc: "绿色通道，最快3天放款" },
      { title: "利率优惠", desc: "园区企业专享优惠利率" },
      { title: "专业团队", desc: "一对一专属客户经理服务" },
    ],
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
            <div className="h-48 bg-blue-600 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 flex items-end">
                <div className="bg-white p-2 rounded-lg shadow-lg mr-6">
                  <ImageWithFallback
                    src={company.logo}
                    alt={company.name}
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
                <div className="text-white mb-2">
                  <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                  <div className="flex items-center gap-4 text-blue-50">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {company.address}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-4 h-4" />
                      评分 {company.rating}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h2 className="text-xl font-bold mb-4">机构简介</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {company.description}
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">特色服务</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {company.features.map((feature, index) => (
                        <div
                          key={index}
                          className="p-4 bg-blue-50 rounded-lg border border-blue-100"
                        >
                          <h3 className="font-semibold text-blue-900 mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-blue-700">
                            {feature.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xl font-bold mb-4">业务范围</h2>
                    <div className="flex flex-wrap gap-2">
                      {company.services.map((service, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1 text-sm"
                        >
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-gray-50 border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-lg">联系方式</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span>{company.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Globe className="w-5 h-5 text-blue-600" />
                        <span>{company.website}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        <span>{company.address}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="w-6 h-6 text-green-600 shrink-0" />
                        <div>
                          <h3 className="font-semibold text-green-900 mb-1">
                            官方认证
                          </h3>
                          <p className="text-sm text-green-700">
                            该机构已通过园区官方认证，服务质量有保障。
                          </p>
                        </div>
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
