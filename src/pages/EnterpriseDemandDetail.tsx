import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Building2, DollarSign, Calendar, Phone, Mail, FileText, Download, User, TrendingUp, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export function EnterpriseDemandDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 模拟数据 - 实际应用中应该根据 id 从后端获取
  const demandData: { [key: string]: any } = {
    '1': {
      id: 1,
      enterpriseName: '重庆科技创新有限公司',
      amount: '300万',
      type: '贷款',
      purpose: '研发设备采购',
      interestRate: '4.0%-4.5%',
      period: '3年',
      contactName: '张经理',
      contactPhone: '138****5678',
      contactEmail: 'zhang@example.com',
      description: '公司计划引进新型研发设备，提升产品技术水平，需要资金支持。我们是一家专注于智能制造领域的高新技术企业，成立于2018年，目前拥有专利技术15项，年营收达到5000万元。此次融资主要用于购置先进的研发设备和扩大研发团队，预计项目实施后可提升产品竞争力30%以上。',
      enterpriseInfo: {
        registeredCapital: '1000万',
        establishedDate: '2018年3月',
        industry: '智能制造',
        employees: '120人',
        annualRevenue: '5000万',
        creditRating: 'AA',
        address: '重庆市渝北区创新大道123号'
      },
      financialInfo: {
        totalAssets: '8000万',
        totalLiabilities: '3000万',
        netAssets: '5000万',
        profitLastYear: '800万',
        taxLastYear: '200万'
      },
      attachments: [
        { name: '企业营业执照.pdf', size: '2.3MB', uploadDate: '2024-11-20' },
        { name: '财务报表.xlsx', size: '1.5MB', uploadDate: '2024-11-20' },
        { name: '项目可行性报告.docx', size: '5.2MB', uploadDate: '2024-11-21' },
        { name: '设备采购清单.pdf', size: '1.8MB', uploadDate: '2024-11-21' }
      ],
      status: '审核中',
      submitDate: '2024-11-20',
      expectedResponseTime: '5个工作日'
    },
    '2': {
      id: 2,
      enterpriseName: '奉节智能制造企业',
      amount: '500万',
      type: '担保',
      purpose: '扩大生产规模',
      interestRate: '4.2%-4.8%',
      period: '5年',
      contactName: '李总',
      contactPhone: '139****1234',
      contactEmail: 'li@example.com',
      description: '企业发展迅速，需要扩建厂房和增加生产线，寻求担保支持。公司主营智能装备制造，产品远销国内外，目前订单充足，急需扩大产能。计划新建3000平方米厂房，引进自动化生产线5条，预计投产后年产值可增加3000万元。',
      enterpriseInfo: {
        registeredCapital: '2000万',
        establishedDate: '2015年6月',
        industry: '智能装备制造',
        employees: '200人',
        annualRevenue: '1.2亿',
        creditRating: 'AAA',
        address: '重庆市奉节县工业园区'
      },
      financialInfo: {
        totalAssets: '1.5亿',
        totalLiabilities: '6000万',
        netAssets: '9000万',
        profitLastYear: '1500万',
        taxLastYear: '400万'
      },
      attachments: [
        { name: '企业营业执照.pdf', size: '2.1MB', uploadDate: '2024-11-18' },
        { name: '近三年财务审计报告.pdf', size: '8.5MB', uploadDate: '2024-11-18' },
        { name: '扩建项目规划书.docx', size: '6.3MB', uploadDate: '2024-11-19' },
        { name: '土地使用证.pdf', size: '1.2MB', uploadDate: '2024-11-19' }
      ],
      status: '已通过',
      submitDate: '2024-11-18',
      expectedResponseTime: '7个工作日'
    },
    '3': {
      id: 3,
      enterpriseName: '重庆新材料科技公司',
      amount: '200万',
      type: '咨询',
      purpose: '融资方案咨询',
      interestRate: '-',
      period: '-',
      contactName: '王女士',
      contactPhone: '137****9876',
      contactEmail: 'wang@example.com',
      description: '公司处于快速发展期，希望获得专业的融资规划和财务咨询服务。我们是一家新材料研发企业，拥有多项核心技术，产品应用于新能源、航空航天等领域。目前需要专业机构帮助制定融资策略，优化资本结构，为下一步发展做好准备。',
      enterpriseInfo: {
        registeredCapital: '500万',
        establishedDate: '2020年1月',
        industry: '新材料研发',
        employees: '80人',
        annualRevenue: '3000万',
        creditRating: 'A',
        address: '重庆市高新区科技园'
      },
      financialInfo: {
        totalAssets: '4000万',
        totalLiabilities: '1500万',
        netAssets: '2500万',
        profitLastYear: '500万',
        taxLastYear: '120万'
      },
      attachments: [
        { name: '企业营业执照.pdf', size: '2.0MB', uploadDate: '2024-11-22' },
        { name: '技术专利证书.pdf', size: '3.5MB', uploadDate: '2024-11-22' },
        { name: '产品介绍.pptx', size: '12.5MB', uploadDate: '2024-11-22' }
      ],
      status: '待审核',
      submitDate: '2024-11-22',
      expectedResponseTime: '3个工作日'
    },
    '4': {
      id: 4,
      enterpriseName: '奉节绿色农业发展公司',
      amount: '150万',
      type: '贷款',
      purpose: '农业设施建设',
      interestRate: '3.8%-4.2%',
      period: '2年',
      contactName: '刘总',
      contactPhone: '136****5432',
      contactEmail: 'liu@example.com',
      description: '建设现代化农业设施，发展绿色有机农业，需要低息贷款支持。公司致力于打造绿色有机农产品品牌，计划建设智能温室大棚10000平方米，配套灌溉系统和环境监测设备，发展高附加值农产品种植。',
      enterpriseInfo: {
        registeredCapital: '300万',
        establishedDate: '2019年5月',
        industry: '现代农业',
        employees: '50人',
        annualRevenue: '1000万',
        creditRating: 'A',
        address: '重庆市奉节县农业示范区'
      },
      financialInfo: {
        totalAssets: '2000万',
        totalLiabilities: '800万',
        netAssets: '1200万',
        profitLastYear: '200万',
        taxLastYear: '50万'
      },
      attachments: [
        { name: '企业营业执照.pdf', size: '1.9MB', uploadDate: '2024-11-21' },
        { name: '土地承包合同.pdf', size: '2.5MB', uploadDate: '2024-11-21' },
        { name: '项目建设方案.docx', size: '4.8MB', uploadDate: '2024-11-21' },
        { name: '环评报告.pdf', size: '6.2MB', uploadDate: '2024-11-21' }
      ],
      status: '审核中',
      submitDate: '2024-11-21',
      expectedResponseTime: '5个工作日'
    },
    '5': {
      id: 5,
      enterpriseName: '重庆电子商务有限公司',
      amount: '400万',
      type: '贷款',
      purpose: '平台升级改造',
      interestRate: '4.3%-4.7%',
      period: '4年',
      contactName: '陈经理',
      contactPhone: '135****7890',
      contactEmail: 'chen@example.com',
      description: '电商平台需要技术升级和市场拓展，申请流动资金贷款。公司运营的电商平台目前日均订单量超过5000单，为进一步提升用户体验和扩大市场份额，需要对平台进行全面技术升级，包括引入AI推荐系统、优化物流系统等。',
      enterpriseInfo: {
        registeredCapital: '800万',
        establishedDate: '2017年9月',
        industry: '电子商务',
        employees: '150人',
        annualRevenue: '8000万',
        creditRating: 'AA',
        address: '重庆市江北区电商产业园'
      },
      financialInfo: {
        totalAssets: '1.2亿',
        totalLiabilities: '5000万',
        netAssets: '7000万',
        profitLastYear: '1200万',
        taxLastYear: '300万'
      },
      attachments: [
        { name: '企业营业执照.pdf', size: '2.2MB', uploadDate: '2024-11-19' },
        { name: '平台运营数据报告.pdf', size: '5.5MB', uploadDate: '2024-11-19' },
        { name: '技术升级方案.docx', size: '7.2MB', uploadDate: '2024-11-20' },
        { name: '市场分析报告.pdf', size: '4.8MB', uploadDate: '2024-11-20' }
      ],
      status: '审核中',
      submitDate: '2024-11-19',
      expectedResponseTime: '5个工作日'
    }
  };

  const demand = demandData[id || '1'] || demandData['1'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case '已通过':
        return 'bg-green-100 text-green-800';
      case '审核中':
        return 'bg-yellow-100 text-yellow-800';
      case '待审核':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '贷款':
        return DollarSign;
      case '担保':
        return Building2;
      case '咨询':
        return FileText;
      default:
        return DollarSign;
    }
  };

  const TypeIcon = getTypeIcon(demand.type);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/finance')}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回金融信息
          </Button>
        </motion.div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between">
            <div>
              <h1 className="mb-2">{demand.enterpriseName}</h1>
              <p className="text-gray-600">企业融资需求详情</p>
            </div>
            <Badge className={getStatusColor(demand.status)}>
              {demand.status}
            </Badge>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Demand Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TypeIcon className="w-5 h-5 text-blue-600" />
                    需求概况
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">需求类型</p>
                      <Badge variant="outline" className="text-base">
                        {demand.type}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">需求金额</p>
                      <p className="text-2xl font-bold text-blue-600">{demand.amount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">资金用途</p>
                      <p className="font-medium">{demand.purpose}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">期望贷款期限</p>
                      <p className="font-medium">{demand.period}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">期望利率范围</p>
                      <p className="font-medium">{demand.interestRate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">提交时间</p>
                      <p className="font-medium">{demand.submitDate}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-2">详细描述</p>
                    <p className="text-gray-800 leading-relaxed">{demand.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Enterprise Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    企业基本信息
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">注册资本</p>
                      <p className="font-medium">{demand.enterpriseInfo.registeredCapital}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">成立时间</p>
                      <p className="font-medium">{demand.enterpriseInfo.establishedDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">所属行业</p>
                      <p className="font-medium">{demand.enterpriseInfo.industry}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">员工人数</p>
                      <p className="font-medium">{demand.enterpriseInfo.employees}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">年营收</p>
                      <p className="font-medium">{demand.enterpriseInfo.annualRevenue}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">信用评级</p>
                      <Badge variant="secondary">{demand.enterpriseInfo.creditRating}</Badge>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600 mb-1">企业地址</p>
                      <p className="font-medium">{demand.enterpriseInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Financial Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    财务信息
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">总资产</p>
                      <p className="font-medium text-lg">{demand.financialInfo.totalAssets}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">总负债</p>
                      <p className="font-medium text-lg">{demand.financialInfo.totalLiabilities}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">净资产</p>
                      <p className="font-medium text-lg text-green-600">{demand.financialInfo.netAssets}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">去年利润</p>
                      <p className="font-medium text-lg text-blue-600">{demand.financialInfo.profitLastYear}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">去年纳税</p>
                      <p className="font-medium text-lg">{demand.financialInfo.taxLastYear}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Attachments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    附件材料
                  </CardTitle>
                  <CardDescription>
                    共 {demand.attachments.length} 个文件
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {demand.attachments.map((file: any, index: number) => (
                      <motion.div
                        key={index}
                        whileHover={{ backgroundColor: '#F9FAFB' }}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{file.name}</p>
                            <p className="text-sm text-gray-600">
                              {file.size} · 上传于 {file.uploadDate}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="gap-2">
                          <Download className="w-4 h-4" />
                          下载
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    联系方式
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">联系人</p>
                      <p className="font-medium">{demand.contactName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">联系电话</p>
                      <p className="font-medium">{demand.contactPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">电子邮箱</p>
                      <p className="font-medium text-sm">{demand.contactEmail}</p>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>

            {/* Processing Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    处理进度
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">当前状态</p>
                    <Badge className={getStatusColor(demand.status)}>
                      {demand.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">提交时间</p>
                    <p className="font-medium">{demand.submitDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">预计响应时间</p>
                    <p className="font-medium">{demand.expectedResponseTime}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>


          </div>
        </div>
      </div>
    </div>
  );
}
