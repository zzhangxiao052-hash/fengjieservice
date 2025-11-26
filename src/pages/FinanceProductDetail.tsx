import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, AlertCircle, FileText, Landmark } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function FinanceProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const product = {
    id: Number(id),
    name: '企业信用贷',
    bank: '工商银行',
    type: '信用贷款',
    rate: '4.5%',
    amount: '50-500万',
    period: '1-3年',
    description: '无需抵押担保，纯信用贷款。主要面向经营状况良好、信用记录优质的小微企业，用于满足企业日常生产经营周转资金需求。',
    requirements: [
      '企业成立满2年，且连续经营',
      '纳税信用评级B级（含）以上',
      '企业及实际控制人信用记录良好',
      '近一年销售收入不低于500万元'
    ],
    materials: [
      '营业执照正副本',
      '近两年财务报表',
      '近一年纳税证明',
      '近6个月银行流水',
      '经营场地证明文件'
    ],
    process: [
      { title: '在线申请', desc: '填写基本信息提交申请' },
      { title: '银行初审', desc: '银行客户经理对接核实' },
      { title: '授信审批', desc: '提交资料进行审批' },
      { title: '签约放款', desc: '签订合同发放贷款' }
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
          {/* Header Section */}
          <Card className="mb-6 shadow-lg border-t-4 border-t-blue-600">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-0">
                      {product.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Landmark className="w-5 h-5" />
                    <span>{product.bank}</span>
                  </div>
                </div>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-md w-full md:w-auto">
                  立即申请
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-1">参考年化利率</p>
                  <p className="text-2xl font-bold text-blue-600">{product.rate}</p>
                </div>
                <div className="text-center border-l border-gray-100">
                  <p className="text-sm text-gray-500 mb-1">额度范围</p>
                  <p className="text-2xl font-bold text-gray-900">{product.amount}</p>
                </div>
                <div className="text-center border-l border-gray-100">
                  <p className="text-sm text-gray-500 mb-1">贷款期限</p>
                  <p className="text-2xl font-bold text-gray-900">{product.period}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">产品介绍</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">申请条件</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {product.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">所需材料</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {product.materials.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="shadow-md bg-gray-50">
                <CardHeader>
                  <CardTitle className="text-lg">办理流程</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative pl-4 space-y-6">
                    <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-200" />
                    {product.process.map((step, index) => (
                      <div key={index} className="relative flex items-start gap-4">
                        <div className="w-3 h-3 rounded-full bg-blue-600 mt-1.5 relative z-10 ring-4 ring-white" />
                        <div>
                          <h4 className="font-medium text-gray-900">{step.title}</h4>
                          <p className="text-sm text-gray-500">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md border-orange-100 bg-orange-50">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-orange-900 mb-1">温馨提示</h4>
                      <p className="text-sm text-orange-800">
                        贷款额度、利率以最终审批结果为准。银行不会向您收取任何中介费用。
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
