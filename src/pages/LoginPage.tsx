import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, Lock, User, Home } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from 'sonner';

export function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: '',
    code: '',
    remember: false
  });
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.username) {
      toast.error('请输入用户名或手机号');
      return;
    }
    
    if (!formData.password) {
      toast.error('请输入密码');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // 模拟登录请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 简单的模拟验证
      if (formData.username === 'admin' && formData.password === '123456') {
        toast.success('登录成功！');
        
        // 存储登录状态
        if (formData.remember) {
          localStorage.setItem('user', JSON.stringify({
            username: formData.username,
            loginTime: new Date().toISOString()
          }));
        } else {
          sessionStorage.setItem('user', JSON.stringify({
            username: formData.username,
            loginTime: new Date().toISOString()
          }));
        }
        
        // 跳转到首页
        navigate('/');
      } else {
        toast.error('用户名或密码错误');
      }
    } catch (error) {
      toast.error('登录失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSmsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.phone) {
      toast.error('请输入手机号');
      return;
    }
    
    if (!formData.code) {
      toast.error('请输入验证码');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // 模拟登录请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 简单的模拟验证
      if (formData.phone === '13800138000' && formData.code === '123456') {
        toast.success('登录成功！');
        
        // 存储登录状态
        if (formData.remember) {
          localStorage.setItem('user', JSON.stringify({
            phone: formData.phone,
            loginTime: new Date().toISOString()
          }));
        } else {
          sessionStorage.setItem('user', JSON.stringify({
            phone: formData.phone,
            loginTime: new Date().toISOString()
          }));
        }
        
        // 跳转到首页
        navigate('/');
      } else {
        toast.error('手机号或验证码错误');
      }
    } catch (error) {
      toast.error('登录失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendCode = async () => {
    if (!formData.phone) {
      toast.error('请输入手机号');
      return;
    }
    
    // 模拟发送验证码
    toast.success('验证码已发送');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4 relative">
      {/* 回到首页按钮 - 左上角 */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute top-4 left-4"
      >
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => navigate('/')}
          className="flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          回到首页
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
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
          <p className="text-gray-600">欢迎登录</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle>登录</CardTitle>
            <CardDescription>使用您的账号登录平台</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="password" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password">密码登录</TabsTrigger>
                <TabsTrigger value="sms">短信登录</TabsTrigger>
              </TabsList>

              {/* Password Login */}
              <TabsContent value="password">
                <form onSubmit={handlePasswordLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">用户名 / 手机号</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input 
                        id="username"
                        placeholder="请输入用户名或手机号" 
                        className="pl-10"
                        value={formData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">密码</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input 
                        id="password"
                        type="password" 
                        placeholder="请输入密码" 
                        className="pl-10"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="remember" 
                        checked={formData.remember}
                        onCheckedChange={(checked) => handleInputChange('remember', checked)}
                      />
                      <label
                        htmlFor="remember"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        记住我
                      </label>
                    </div>
                    <a href="#" className="text-sm text-blue-600 hover:underline">
                      忘记密码？
                    </a>
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                    {isLoading ? '登录中...' : '登录'}
                  </Button>
                </form>
              </TabsContent>

              {/* SMS Login */}
              <TabsContent value="sms">
                <form onSubmit={handleSmsLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">手机号</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input 
                        id="phone"
                        placeholder="请输入手机号" 
                        className="pl-10"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="code">验证码</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="code"
                        placeholder="请输入验证码" 
                        className="flex-1"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value)}
                      />
                      <Button type="button" variant="outline" onClick={handleSendCode}>
                        获取验证码
                      </Button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                    {isLoading ? '登录中...' : '登录'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm text-gray-600">
              还没有账号？
              <a href="/register" className="text-blue-600 hover:underline ml-2">
                立即注册
              </a>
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