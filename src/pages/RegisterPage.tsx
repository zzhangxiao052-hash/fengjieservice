import { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, User, Phone, Lock, Mail, ArrowLeft } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

export function RegisterPage() {
  const [countdown, setCountdown] = useState(0);
  const [formData, setFormData] = useState({
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    verificationCode: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendCode = () => {
    if (!formData.phone) {
      toast.error('请输入手机号');
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      toast.error('请输入正确的手机号');
      return;
    }

    // 模拟发送验证码
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    toast.success('验证码已发送');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.phone) {
      toast.error('请输入手机号');
      return;
    }
    
    if (!formData.username) {
      toast.error('请输入用户名');
      return;
    }
    
    if (!formData.password) {
      toast.error('请输入密码');
      return;
    }
    
    if (formData.password.length < 8) {
      toast.error('密码长度不能少于8位');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('两次输入的密码不一致');
      return;
    }
    
    if (!formData.verificationCode) {
      toast.error('请输入验证码');
      return;
    }
    
    // 模拟注册成功
    toast.success('注册成功！请登录');
    // 这里可以添加跳转到登录页面的逻辑
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* 返回按钮 */}
        <Link to="/login" className="inline-flex items-center text-sm text-gray-600 hover:text-blue-600 mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回登录
        </Link>

        {/* Logo and Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4"
          >
            <Building2 className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="mb-2">奉节智慧园区服务平台</h1>
          <p className="text-gray-600">用户注册</p>
        </div>

        {/* Register Card */}
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle>注册账号</CardTitle>
            <CardDescription>创建您的个人账号</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 手机号 */}
              <div className="space-y-2">
                <Label htmlFor="phone">手机号 *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="phone"
                    type="tel"
                    placeholder="请输入手机号" 
                    className="pl-10"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                  />
                </div>
              </div>

              {/* 验证码 */}
              <div className="space-y-2">
                <Label htmlFor="code">验证码 *</Label>
                <div className="flex gap-2">
                  <Input 
                    id="code"
                    placeholder="请输入验证码" 
                    className="flex-1"
                    value={formData.verificationCode}
                    onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                  />
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={handleSendCode}
                    disabled={countdown > 0}
                    className="w-28"
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </Button>
                </div>
              </div>

              {/* 用户名 */}
              <div className="space-y-2">
                <Label htmlFor="username">用户名 *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="username"
                    placeholder="请输入用户名（6-20个字符）" 
                    className="pl-10"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                  />
                </div>
              </div>

              {/* 邮箱（可选） */}
              <div className="space-y-2">
                <Label htmlFor="email">邮箱</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="请输入邮箱（可选）" 
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
              </div>

              {/* 密码 */}
              <div className="space-y-2">
                <Label htmlFor="password">密码 *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="password"
                    type="password"
                    placeholder="请输入密码（8-20个字符）" 
                    className="pl-10"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                  />
                </div>
              </div>

              {/* 确认密码 */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">确认密码 *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    id="confirmPassword"
                    type="password"
                    placeholder="请再次输入密码" 
                    className="pl-10"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  />
                </div>
              </div>

              {/* 协议同意 */}
              <div className="flex items-start space-x-2 pt-2">
                <Checkbox id="agree" />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor="agree"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    我已阅读并同意
                    <a href="#" className="text-blue-600 hover:underline mx-1">《用户协议》</a>
                    和
                    <a href="#" className="text-blue-600 hover:underline mx-1">《隐私政策》</a>
                  </label>
                </div>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                注册
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm text-gray-600">
              已有账号？
              <Link to="/login" className="text-blue-600 hover:underline ml-2">
                立即登录
              </Link>
            </div>
          </CardFooter>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>© 2025 奉节智慧园区服务平台 版权所有</p>
        </div>
      </motion.div>
    </div>
  );
}