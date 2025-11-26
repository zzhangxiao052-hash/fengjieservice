import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  TrendingUp, 
  Truck, 
  Users,
  ChevronRight,
  FileText,
  DollarSign
} from 'lucide-react';
import { ImageCarousel } from '../components/ImageCarousel';
import { VerticalScrollCards } from '../components/VerticalScrollCards';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner@2.0.3';

export function HomePage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const navigate = useNavigate();

  const carouselSlides = [
    {
      image: 'https://images.unsplash.com/photo-1758304481667-71d545c91241?w=1200',
      title: '奉节智慧园区 - 产业新高地',
      description: '打造西部地区一流的现代化产业园区'
    },
    {
      image: 'https://images.unsplash.com/photo-1680595848057-66631ee6fd1f?w=1200',
      title: '现代化厂房设施',
      description: '配套完善，助力企业快速发展'
    },
    {
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200',
      title: '科技创新驱动',
      description: '智能化管理，数字化服务'
    }
  ];

  const announcements = [
    { id: 1, title: '关于开展2025年度企业入驻申请的通知', date: '2025-10-15', type: 'important', link: 'https://fengjie-park.gov.cn/announcement/2025-application' },
    { id: 2, title: '园区优惠政策最新解读', date: '2025-10-14', type: 'policy', link: 'https://fengjie-park.gov.cn/announcement/policy-interpretation' },
    { id: 3, title: '第三季度园区企业发展报告', date: '2025-10-12', type: 'report', link: 'https://fengjie-park.gov.cn/announcement/q3-report' },
    { id: 4, title: '智慧园区服务平台升级公告', date: '2025-10-10', type: 'notice', link: 'https://fengjie-park.gov.cn/announcement/platform-upgrade' }
  ];

  const policies = [
    { 
      title: '税收优惠政策', 
      content: '入驻企业前三年享受企业所得税减免，第一年免征，第二、三年减半征收。',
      link: 'https://fengjie-park.gov.cn/policy/税收优惠政策'
    },
    { 
      title: '租金补贴政策', 
      content: '对符合条件的企业给予厂房租金50%的补贴，补贴期限最长为3年。',
      link: 'https://fengjie-park.gov.cn/policy/租金补贴政策'
    },
    { 
      title: '人才引进政策', 
      content: '引进高层次人才给予最高100万元安家补贴，享受子女入学、医疗等配套服务。',
      link: 'https://fengjie-park.gov.cn/policy/人才引进政策'
    },
    { 
      title: '研发创新支持', 
      content: '对企业研发投入给予20%的资金补助，最高不超过500万元。',
      link: 'https://fengjie-park.gov.cn/policy/研发创新支持'
    }
  ];

  const investmentProjects = [
    {
      title: '先进制造业项目招商',
      description: '寻找智能装备制造、新材料等领域的优质企业入驻',
      address: '奉节工业园区A区',
      contact: '张经理',
      phone: '023-12345678',
      email: 'investment@fengjie.gov.cn'
    },
    {
      title: '现代物流产业招商',
      description: '打造区域性物流枢纽，欢迎物流企业洽谈合作',
      address: '奉节工业园区B区',
      contact: '李经理',
      phone: '023-87654321',
      email: 'logistics@fengjie.gov.cn'
    }
  ];

  const financialProducts = [
    { id: 1, name: '企业信用贷', bank: '工商银行', rate: '4.5%', amount: '最高500万' },
    { id: 2, name: '供应链金融', bank: '建设银行', rate: '4.8%', amount: '最高1000万' },
    { id: 3, name: '科技创新贷', bank: '农业银行', rate: '4.2%', amount: '最高300万' },
    { id: 4, name: '政府担保贷', bank: '中国银行', rate: '4.3%', amount: '最高800万' },
    { id: 5, name: '设备融资租赁', bank: '交通银行', rate: '5.0%', amount: '最高2000万' },
    { id: 6, name: '流动资金贷', bank: '招商银行', rate: '4.6%', amount: '最高600万' },
    { id: 7, name: '出口退税贷', bank: '浦发银行', rate: '4.4%', amount: '最高400万' },
    { id: 8, name: '知识产权质押贷', bank: '民生银行', rate: '4.7%', amount: '最高500万' },
    { id: 9, name: '小微企业贷', bank: '光大银行', rate: '5.2%', amount: '最高200万' },
    { id: 10, name: '园区优惠贷', bank: '华夏银行', rate: '3.9%', amount: '最高1500万' },
    { id: 11, name: '绿色发展贷', bank: '兴业银行', rate: '4.1%', amount: '最高1000万' },
    { id: 12, name: '创新创业贷', bank: '平安银行', rate: '4.8%', amount: '最高300万' }
  ];

  const talentCards = [
    { id: 1, company: '智能科技有限公司', position: '软件工程师', salary: '8-15K', education: '本科', experience: '3-5年' },
    { id: 2, company: '新材料研发中心', position: '研发工程师', salary: '10-18K', education: '硕士', experience: '1-3年' },
    { id: 3, company: '现代制造集团', position: '机械工程师', salary: '9-16K', education: '本科', experience: '2-4年' },
    { id: 4, company: '环保科技公司', position: '环境工程师', salary: '7-12K', education: '本科', experience: '1-3年' },
    { id: 5, company: '电子信息企业', position: '硬件工程师', salary: '10-17K', education: '本科', experience: '3-5年' },
    { id: 6, company: '生物医药公司', position: '实验室技术员', salary: '6-10K', education: '本科', experience: '1-2年' },
    { id: 7, company: '新能源科技', position: '电气工程师', salary: '11-19K', education: '硕士', experience: '2-4年' },
    { id: 8, company: '智慧物流企业', position: '物流管理', salary: '7-13K', education: '本科', experience: '2-3年' },
    { id: 9, company: '自动化设备厂', position: '自动化工程师', salary: '12-20K', education: '硕士', experience: '3-5年' },
    { id: 10, company: '数据科技公司', position: '数据分析师', salary: '9-15K', education: '本科', experience: '2-4年' },
    { id: 11, company: '云计算企业', position: '云架构师', salary: '15-25K', education: '硕士', experience: '5年以上' },
    { id: 12, company: 'AI研发中心', position: '算法工程师', salary: '13-22K', education: '硕士', experience: '3-5年' }
  ];

  const logisticsCompanies = [
    { id: 1, name: '顺丰速运', service: '快递物流', coverage: '全国', rating: 4.8 },
    { id: 2, name: '德邦物流', service: '零担整车', coverage: '全国', rating: 4.6 },
    { id: 3, name: '中通快递', service: '快递配送', coverage: '全国', rating: 4.5 },
    { id: 4, name: '京东物流', service: '仓储配送', coverage: '全国', rating: 4.7 },
    { id: 5, name: '圆通速递', service: '快递服务', coverage: '全国', rating: 4.4 },
    { id: 6, name: '申通快递', service: '快递物流', coverage: '全国', rating: 4.3 },
    { id: 7, name: '韵达速递', service: '快递服务', coverage: '全国', rating: 4.5 },
    { id: 8, name: '百世快递', service: '综合物流', coverage: '全国', rating: 4.2 },
    { id: 9, name: '天天快递', service: '快递配送', coverage: '全国', rating: 4.1 },
    { id: 10, name: '邮政EMS', service: '邮政快递', coverage: '全球', rating: 4.6 },
    { id: 11, name: '跨越速运', service: '限时速运', coverage: '全国', rating: 4.4 },
    { id: 12, name: '安能物流', service: '快运物流', coverage: '全国', rating: 4.3 }
  ];

  // 点击处理函数
  const handleFinanceClick = (product: any) => {
    toast.success(`查看 ${product.name} 详情`, {
      description: `${product.bank} - 利率 ${product.rate}`,
      action: {
        label: '前往金融页面',
        onClick: () => navigate('/finance')
      }
    });
  };

  const handleTalentClick = (talent: any) => {
    toast.success(`查看 ${talent.position} 职位详情`, {
      description: `${talent.company} - ${talent.salary}`,
      action: {
        label: '前往人才页面',
        onClick: () => navigate('/talent')
      }
    });
  };

  const handleLogisticsClick = (company: any) => {
    toast.success(`查看 ${company.name} 详情`, {
      description: `${company.service} - 覆盖${company.coverage}`,
      action: {
        label: '前往物流页面',
        onClick: () => navigate('/logistics')
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ImageCarousel slides={carouselSlides} />
      </div>

      {/* Park Overview & Announcements */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Park Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-blue-600" />
                  园区概况
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  奉节智慧园区位于重庆市奉节县，总规划面积15平方公里，是集先进制造、现代物流、
                  科技研发于一体的综合性产业园区。园区基础设施完善，配套服务齐全，已入驻企业200余家，
                  年产值超过50亿元。园区致力于打造智能化、数字化的现代产业集群，为企业提供全方位服务支持。
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-blue-600">200+</div>
                    <div className="text-sm text-gray-600 mt-1">入驻企业</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-blue-600">15km²</div>
                    <div className="text-sm text-gray-600 mt-1">园区面积</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-blue-600">50亿+</div>
                    <div className="text-sm text-gray-600 mt-1">年产值</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  通知公告
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {announcements.map((announcement) => (
                  <a
                    key={announcement.id}
                    href={announcement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-800">
                        {announcement.title} <span className="text-xs text-gray-500 ml-2">（公告详情页）</span>
                      </span>
                      <span className="text-xs text-gray-500">发布日期: {announcement.date}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Geographic Advantage & Policies */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Geographic Advantage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  地理优势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">
                  奉节位于长江三峡腹地，是重庆市东北部的门户城市。园区交通便利，
                  距离万州机场60公里，紧邻沪渝高速和郑万高铁，水陆空交通网络完善。
                  区位优势明显，辐射川东、鄂西、陕南等地区，是企业拓展市场的理想选择。
                </p>
                <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                  <MapPin className="w-12 h-12 text-gray-400" />
                  <span className="ml-2 text-gray-500">地图加载中...</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Policies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  园区政策
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {policies.map((policy, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left hover:text-blue-600">
                        <a
                          href={policy.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="block w-full"
                        >
                          {policy.title} <span className="text-xs text-gray-500 ml-2">（政策详情页）</span>
                        </a>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {policy.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Investment Projects */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-600" />
            产业招商
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {investmentProjects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
              >
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {project.address}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      联系人：{project.contact}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      {project.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      {project.email}
                    </div>
                    <Button 
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
                      onClick={() => navigate(`/investment/${index + 1}`)}
                    >
                      查看详情
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Financial Information - 金融信息 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-blue-600" />
            金融信息
          </h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <VerticalScrollCards
                items={financialProducts}
                interval={5000}
                onCardClick={handleFinanceClick}
                renderCard={(product, onClick) => (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onClick={onClick}
                    className="h-full p-3 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-100 flex flex-col justify-between shadow-sm cursor-pointer transition-shadow hover:shadow-md"
                  >
                    <div>
                      <h4 className="mb-1 text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-600 mb-2">{product.bank}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">利率：</span>
                        <span className="text-blue-600">{product.rate}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">额度：</span>
                        <span className="text-blue-600">{product.amount}</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-2 text-xs h-7"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClick?.();
                      }}
                    >
                      了解更多
                    </Button>
                  </motion.div>
                )}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Talent Information - 人才信息 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            人才信息
          </h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <VerticalScrollCards
                items={talentCards}
                interval={5000}
                onCardClick={handleTalentClick}
                renderCard={(talent, onClick) => (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onClick={onClick}
                    className="h-full cursor-pointer"
                  >
                    <Card className="shadow-sm h-full flex flex-col hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2 pt-3 px-3">
                        <CardTitle className="text-sm leading-tight">{talent.position}</CardTitle>
                        <CardDescription className="text-xs">{talent.company}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col px-3 pb-3">
                        <div className="flex flex-wrap gap-1 mb-2">
                          <Badge variant="outline" className="text-xs px-1.5 py-0">{talent.salary}</Badge>
                          <Badge variant="outline" className="text-xs px-1.5 py-0">{talent.education}</Badge>
                          <Badge variant="outline" className="text-xs px-1.5 py-0">{talent.experience}</Badge>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full mt-auto text-xs h-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            onClick?.();
                          }}
                        >
                          查看详情
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Logistics Information - 物流信息 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="mb-6 flex items-center gap-2">
            <Truck className="w-6 h-6 text-blue-600" />
            物流信息
          </h2>
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <VerticalScrollCards
                items={logisticsCompanies}
                interval={5000}
                onCardClick={handleLogisticsClick}
                renderCard={(company, onClick) => (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onClick={onClick}
                    className="h-full p-3 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 flex flex-col justify-between shadow-sm cursor-pointer transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm">{company.name}</h4>
                        <Badge variant="secondary" className="text-xs px-1.5 py-0">{company.rating} ⭐</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">服务：{company.service}</p>
                      <p className="text-xs text-gray-600">覆盖：{company.coverage}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full text-xs h-7 mt-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClick?.();
                      }}
                    >
                      查看详情
                    </Button>
                  </motion.div>
                )}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}