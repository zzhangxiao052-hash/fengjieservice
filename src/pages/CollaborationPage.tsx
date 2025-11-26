import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Wrench, Filter, MessageSquare, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';

export function CollaborationPage() {
  const navigate = useNavigate();
  const tasks = [
    {
      id: 1,
      title: '精密零件加工任务',
      type: '加工',
      company: '机械制造公司',
      description: '需要CNC精密加工服务',
      deadline: '2025-10-28',
      budget: '5-8万',
      status: '招标中',
      quotes: 15,
      views: 89
    },
    {
      id: 2,
      title: '产品组装外包',
      type: '组装',
      company: '电子科技公司',
      description: '电子产品组装外包',
      deadline: '2025-11-05',
      budget: '3-5万',
      status: '招标中',
      quotes: 8,
      views: 56
    }
  ];

  const activeEnterprises = [
    { name: '精密加工厂', rating: 4.9, projects: 156 },
    { name: '智能组装中心', rating: 4.8, projects: 132 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">生产协作</h1>
          <p className="text-gray-600">协同生产，共创价值</p>
        </motion.div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择地区" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部地区</SelectItem>
                  <SelectItem value="fengjie">奉节县</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="任务状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="open">招标中</SelectItem>
                  <SelectItem value="closed">已完成</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="任务类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="processing">加工</SelectItem>
                  <SelectItem value="assembly">组装</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="按报价次数排序" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quotes">报价次数</SelectItem>
                  <SelectItem value="time">发布时间</SelectItem>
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
                <p className="text-gray-600 mb-1">今日新增</p>
                <h2 className="text-blue-600">12</h2>
              </div>
              <Wrench className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">进行中</p>
                <h2 className="text-blue-600">45</h2>
              </div>
              <TrendingUp className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">历史总计</p>
                <h2 className="text-blue-600">856</h2>
              </div>
              <MessageSquare className="w-12 h-12 text-blue-100" />
            </div>
          </motion.div>
        </div>

        {/* Task List */}
        <div className="space-y-6 mb-8">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            >
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle>{task.title}</CardTitle>
                        <Badge variant="default" className="bg-green-600">
                          {task.status}
                        </Badge>
                        <Badge variant="outline">{task.type}</Badge>
                      </div>
                      <CardDescription>{task.company}</CardDescription>
                    </div>
                    <div className="text-blue-600">{task.budget}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{task.description}</p>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div>截止时间：{task.deadline}</div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      {task.quotes} 报价
                    </div>
                    <div>{task.views} 浏览</div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      onClick={() => navigate(`/collaboration/task/${task.id}`)}
                    >
                      查看详情
                    </Button>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => navigate(`/collaboration/task/${task.id}`)}
                    >
                      立即报价
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Active Enterprises */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="mb-6">活跃企业</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeEnterprises.map((enterprise, idx) => (
              <Card key={idx} className="shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3>{enterprise.name}</h3>
                    <Badge variant="secondary">{enterprise.rating} ⭐</Badge>
                  </div>
                  <p className="text-sm text-gray-600">完成项目：{enterprise.projects}</p>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => navigate(`/collaboration/enterprise/${idx + 1}`)}
                  >
                    查看详情
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>


      </div>
    </div>
  );
}
