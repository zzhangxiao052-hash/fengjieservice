import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Users, 
  Search, 
  Filter, 
  Briefcase, 
  MapPin, 
  DollarSign,
  GraduationCap,
  Clock,
  Star,
  Download,
  Phone,
  Send,
  Calendar
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../components/ui/pagination';
import { Textarea } from '../components/ui/textarea';

export function TalentPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('resumes');
  const [selectedResume, setSelectedResume] = useState<any>(null);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  // Mock data
  const resumes = [
    {
      id: 1,
      name: '张三',
      position: '软件工程师',
      experience: '3-5年',
      education: '本科',
      location: '重庆',
      salary: '8-15K',
      skills: ['Java', 'Python', 'React'],
      phone: '138****8888',
      email: 'zhangsan@example.com'
    },
    {
      id: 2,
      name: '李四',
      position: '产品经理',
      experience: '5-10年',
      education: '硕士',
      location: '重庆',
      salary: '15-25K',
      skills: ['产品设计', '需求分析', 'Axure'],
      phone: '139****9999',
      email: 'lisi@example.com'
    }
  ];

  const jobs = [
    {
      id: 1,
      title: '高级Java开发工程师',
      company: '智能科技有限公司',
      location: '奉节县工业园区',
      salary: '12-20K',
      experience: '3-5年',
      education: '本科',
      type: '全职',
      tags: ['五险一金', '年终奖', '带薪年假'],
      status: '招聘中',
      views: 156,
      applications: 23
    },
    {
      id: 2,
      title: '市场营销专员',
      company: '新材料研发中心',
      location: '奉节县工业园区',
      salary: '6-10K',
      experience: '1-3年',
      education: '本科',
      type: '全职',
      tags: ['五险一金', '绩效奖金'],
      status: '招聘中',
      views: 89,
      applications: 12
    }
  ];

  const recruitmentFairs = [
    {
      id: 1,
      title: '2024春季校园招聘会',
      date: '2024-03-15',
      location: '奉节县体育馆',
      companyCount: 50,
      jobCount: 300,
      status: '进行中',
    },
    {
      id: 2,
      title: '奉节县高新技术企业专场招聘会',
      date: '2024-02-20',
      location: '奉节县人才市场',
      companyCount: 30,
      jobCount: 150,
      status: '已结束',
    },
    {
      id: 3,
      title: '2024夏季人才交流大会',
      date: '2024-07-10',
      location: '奉节县会展中心',
      companyCount: 80,
      jobCount: 500,
      status: '即将开始',
    },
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
          <h1 className="mb-2">人才服务平台</h1>
          <p className="text-gray-600">连接优秀人才与优质企业，助力园区发展</p>
        </motion.div>

        <div className="space-y-6">
            {/* Custom Tabs */}
            <div className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
                <button
                    onClick={() => setActiveTab('resumes')}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${activeTab === 'resumes' ? 'bg-background text-foreground shadow-sm' : ''}`}
                >
                    简历推荐
                </button>
                <button
                    onClick={() => setActiveTab('jobs')}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${activeTab === 'jobs' ? 'bg-background text-foreground shadow-sm' : ''}`}
                >
                    岗位招聘
                </button>
                <button
                    onClick={() => setActiveTab('publish')}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${activeTab === 'publish' ? 'bg-background text-foreground shadow-sm' : ''}`}
                >
                    招聘会列表
                </button>
            </div>

            {/* Resume Recommendation Tab */}
            {activeTab === 'resumes' && (
                <div className="space-y-6">
                    <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>简历筛选</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="space-y-2">
                            <Label>岗位名称</Label>
                            <Input placeholder="搜索岗位..." />
                        </div>
                        <div className="space-y-2">
                            <Label>工作经验</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择经验" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0-1">0-1年</SelectItem>
                                <SelectItem value="1-3">1-3年</SelectItem>
                                <SelectItem value="3-5">3-5年</SelectItem>
                                <SelectItem value="5+">5年以上</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>工作地区</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择地区" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="chongqing">重庆</SelectItem>
                                <SelectItem value="fengjie">奉节</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>学历要求</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择学历" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="junior">大专</SelectItem>
                                <SelectItem value="bachelor">本科</SelectItem>
                                <SelectItem value="master">硕士</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        </div>
                        <div className="flex gap-2">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <Search className="w-4 h-4 mr-2" />
                            搜索
                        </Button>
                        <Button variant="outline">
                            清空条件
                        </Button>
                        </div>
                    </CardContent>
                    </Card>

                    {/* Resume List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {resumes.map((resume) => (
                        <motion.div
                        key={resume.id}
                        whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                        >
                        <Card className="shadow-lg">
                            <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                <CardTitle className="text-lg">{resume.name}</CardTitle>
                                <CardDescription>{resume.position}</CardDescription>
                                </div>
                                <Badge variant="outline">{resume.salary}</Badge>
                            </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="secondary">
                                <Briefcase className="w-3 h-3 mr-1" />
                                {resume.experience}
                                </Badge>
                                <Badge variant="secondary">
                                <GraduationCap className="w-3 h-3 mr-1" />
                                {resume.education}
                                </Badge>
                                <Badge variant="secondary">
                                <MapPin className="w-3 h-3 mr-1" />
                                {resume.location}
                                </Badge>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {resume.skills.map((skill, idx) => (
                                <Badge key={idx} variant="outline">{skill}</Badge>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="flex-1" onClick={() => setSelectedResume(resume)}>
                                    查看详情
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                    <DialogTitle>简历详情 - {resume.name}</DialogTitle>
                                    <DialogDescription>查看候选人完整简历信息</DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                        <Label>求职意向</Label>
                                        <p className="text-sm mt-1">{resume.position}</p>
                                        </div>
                                        <div>
                                        <Label>期望薪资</Label>
                                        <p className="text-sm mt-1">{resume.salary}</p>
                                        </div>
                                        <div>
                                        <Label>工作经验</Label>
                                        <p className="text-sm mt-1">{resume.experience}</p>
                                        </div>
                                        <div>
                                        <Label>学历</Label>
                                        <p className="text-sm mt-1">{resume.education}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <Label>联系方式</Label>
                                        <p className="text-sm mt-1">手机：{resume.phone}</p>
                                        <p className="text-sm">邮箱：{resume.email}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button className="bg-blue-600 hover:bg-blue-700">
                                        <Send className="w-4 h-4 mr-2" />
                                        邀约面试
                                        </Button>
                                        <Button variant="outline">
                                        <Star className="w-4 h-4 mr-2" />
                                        收藏
                                        </Button>
                                        <Button variant="outline">
                                        <Download className="w-4 h-4 mr-2" />
                                        下载简历
                                        </Button>
                                    </div>
                                    </div>
                                </DialogContent>
                                </Dialog>
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                邀约面试
                                </Button>
                            </div>
                            </CardContent>
                        </Card>
                        </motion.div>
                    ))}
                    </div>

                    {/* Pagination */}
                    <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                        <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="#" isActive>1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="#">2</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                    </Pagination>
                </div>
            )}

            {/* Job Recruitment Tab */}
            {activeTab === 'jobs' && (
                <div className="space-y-6">
                    <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>岗位筛选</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="space-y-2">
                            <Label>地区</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择地区" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">全部</SelectItem>
                                <SelectItem value="fengjie">奉节县</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>岗位类型</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择类型" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="tech">技术</SelectItem>
                                <SelectItem value="product">产品</SelectItem>
                                <SelectItem value="marketing">市场</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>经验要求</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择经验" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0-1">0-1年</SelectItem>
                                <SelectItem value="1-3">1-3年</SelectItem>
                                <SelectItem value="3-5">3-5年</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>薪资范围</Label>
                            <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择薪资" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0-8">8K以下</SelectItem>
                                <SelectItem value="8-15">8-15K</SelectItem>
                                <SelectItem value="15+">15K以上</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        </div>
                        <div className="flex gap-2">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <Search className="w-4 h-4 mr-2" />
                            搜索
                        </Button>
                        <Button variant="outline">
                            清空条件
                        </Button>
                        </div>
                    </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 gap-4">
                    {jobs.map((job) => (
                        <motion.div
                        key={job.id}
                        whileHover={{ x: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                        >
                        <Card className="shadow-md">
                            <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3>{job.title}</h3>
                                    <Badge 
                                    variant={job.status === '招聘中' ? 'default' : 'secondary'}
                                    className={job.status === '招聘中' ? 'bg-green-600' : ''}
                                    >
                                    {job.status}
                                    </Badge>
                                </div>
                                <p className="text-gray-600 mb-3">{job.company}</p>
                                <div className="flex flex-wrap gap-4 mb-3">
                                    <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <DollarSign className="w-4 h-4 text-blue-600" />
                                    {job.salary}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <MapPin className="w-4 h-4 text-blue-600" />
                                    {job.location}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <Briefcase className="w-4 h-4 text-blue-600" />
                                    {job.experience}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <GraduationCap className="w-4 h-4 text-blue-600" />
                                    {job.education}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {job.tags.map((tag, idx) => (
                                    <Badge key={idx} variant="outline">{tag}</Badge>
                                    ))}
                                </div>
                                <div className="flex gap-4 text-sm text-gray-500">
                                    <span>浏览：{job.views}</span>
                                    <span>申请：{job.applications}</span>
                                </div>
                                </div>
                                <div className="flex flex-col gap-2 ml-4">
                                <Dialog>
                                    <DialogTrigger asChild>
                                    <Button variant="outline" onClick={() => setSelectedJob(job)}>
                                        查看详情
                                    </Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                        <DialogTitle>{job.title}</DialogTitle>
                                        <DialogDescription>查看岗位详情 - {job.company}</DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label>薪资待遇</Label>
                                            <p className="text-sm mt-1">{job.salary}</p>
                                        </div>
                                        <div>
                                            <Label>工作地点</Label>
                                            <p className="text-sm mt-1">{job.location}</p>
                                        </div>
                                        <div>
                                            <Label>经验要求</Label>
                                            <p className="text-sm mt-1">{job.experience}</p>
                                        </div>
                                        <div>
                                            <Label>学历要求</Label>
                                            <p className="text-sm mt-1">{job.education}</p>
                                        </div>
                                        </div>
                                        <div>
                                        <Label>岗位职责</Label>
                                        <p className="text-sm mt-1 text-gray-600">
                                            1. 负责公司核心产品的开发与维护；<br/>
                                            2. 参与系统架构设计和技术方案制定；<br/>
                                            3. 编写高质量、可维护的代码。
                                        </p>
                                        </div>
                                        <div className="flex gap-2">
                                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                                            立即投递
                                        </Button>
                                        <Button variant="outline">
                                            <Star className="w-4 h-4 mr-2" />
                                            收藏
                                        </Button>
                                        <Button variant="outline">
                                            <Phone className="w-4 h-4 mr-2" />
                                            电话咨询
                                        </Button>
                                        </div>
                                    </div>
                                    </DialogContent>
                                </Dialog>
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                    投递简历
                                </Button>
                                </div>
                            </div>
                            </CardContent>
                        </Card>
                        </motion.div>
                    ))}
                    </div>
                </div>
            )}

            {/* Publish Job Tab (Recruitment Fairs) */}
            {activeTab === 'publish' && (
                <div className="space-y-6">
                    <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>招聘会列表</CardTitle>
                        <CardDescription>查看最新的招聘会信息</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4">
                        {recruitmentFairs.map((fair) => (
                            <motion.div
                            key={fair.id}
                            whileHover={{ x: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                            >
                            <Card className="shadow-md">
                                <CardContent className="pt-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3>{fair.title}</h3>
                                        <Badge
                                        variant={fair.status === '进行中' ? 'default' : 'secondary'}
                                        className={fair.status === '进行中' ? 'bg-green-600' : ''}
                                        >
                                        {fair.status}
                                        </Badge>
                                    </div>
                                    <p className="text-gray-600 mb-3">日期: {fair.date}</p>
                                    <div className="flex flex-wrap gap-4 mb-3">
                                        <div className="flex items-center gap-1 text-sm text-gray-600">
                                        <MapPin className="w-4 h-4 text-blue-600" />
                                        {fair.location}
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-gray-600">
                                        <Users className="w-4 h-4 text-blue-600" />
                                        参展企业: {fair.companyCount}家
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-gray-600">
                                        <Briefcase className="w-4 h-4 text-blue-600" />
                                        提供岗位: {fair.jobCount}个
                                        </div>
                                    </div>
                                    </div>
                                    <div className="flex flex-col gap-2 ml-4">
                                    <Button 
                                        className="bg-blue-600 hover:bg-blue-700"
                                        onClick={() => navigate(`/talent/fair/${fair.id}`)}
                                    >
                                        查看详情
                                    </Button>
                                    {fair.status === '进行中' && (
                                        <Button variant="outline">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        报名参加
                                        </Button>
                                    )}
                                    </div>
                                </div>
                                </CardContent>
                            </Card>
                            </motion.div>
                        ))}
                        </div>
                    </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}