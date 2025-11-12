import { motion } from 'motion/react';
import { Building2, User, Phone, Mail } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Alert, AlertDescription } from '../components/ui/alert';

export function EnterpriseApplicationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="mb-2">企业入驻申请</h1>
          <p className="text-gray-600">欢迎入驻奉节智慧园区，共创美好未来</p>
        </motion.div>

        {/* Info Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Alert>
            <AlertDescription>
              已有账号？<a href="/login" className="text-blue-600 hover:underline ml-2">立即登录</a>
            </AlertDescription>
          </Alert>
        </motion.div>

        {/* Application Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>入驻申请表</CardTitle>
              <CardDescription>请如实填写以下信息，我们将在3个工作日内审核</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-8">
                {/* Account Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <User className="w-5 h-5 text-blue-600" />
                    <h3>账户信息</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>用户名 *</Label>
                      <Input placeholder="请输入用户名（6-20个字符）" />
                    </div>
                    <div className="space-y-2">
                      <Label>登录密码 *</Label>
                      <Input type="password" placeholder="请输入密码（8-20个字符）" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>确认密码 *</Label>
                      <Input type="password" placeholder="请再次输入密码" />
                    </div>
                  </div>
                </div>

                {/* Enterprise Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <h3>企业信息</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                      <Label>企业名称 *</Label>
                      <Input placeholder="请输入企业全称" />
                    </div>
                    <div className="space-y-2">
                      <Label>统一社会信用代码 *</Label>
                      <Input placeholder="请输入18位信用代码" />
                    </div>
                    <div className="space-y-2">
                      <Label>注册资本</Label>
                      <Input placeholder="请输入注册资本" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>主营业务 *</Label>
                      <Textarea 
                        placeholder="请简要描述企业主营业务..." 
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>所属产业 *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择所属产业" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="manufacturing">先进制造</SelectItem>
                          <SelectItem value="electronics">电子信息</SelectItem>
                          <SelectItem value="material">新材料</SelectItem>
                          <SelectItem value="logistics">现代物流</SelectItem>
                          <SelectItem value="other">其他</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>企业规模</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择企业规模" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="micro">微型企业（20人以下）</SelectItem>
                          <SelectItem value="small">小型企业（20-100人）</SelectItem>
                          <SelectItem value="medium">中型企业（100-500人）</SelectItem>
                          <SelectItem value="large">大型企业（500人以上）</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>企业地址 *</Label>
                      <Input placeholder="请输入详细地址" />
                    </div>
                    <div className="space-y-2">
                      <Label>意向入驻园区 *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择园区" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="a">A区 - 先进制造区</SelectItem>
                          <SelectItem value="b">B区 - 电子信息区</SelectItem>
                          <SelectItem value="c">C区 - 综合服务区</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>预计入驻时间</Label>
                      <Input type="date" />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <h3>联系人信息</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>联系人 *</Label>
                      <Input placeholder="请输入联系人姓名" />
                    </div>
                    <div className="space-y-2">
                      <Label>职位</Label>
                      <Input placeholder="请输入职位" />
                    </div>
                    <div className="space-y-2">
                      <Label>联系电话 *</Label>
                      <Input placeholder="请输入11位手机号码" />
                    </div>
                    <div className="space-y-2">
                      <Label>验证码 *</Label>
                      <div className="flex gap-2">
                        <Input placeholder="请输入验证码" className="flex-1" />
                        <Button type="button" variant="outline">
                          获取验证码
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>电子邮箱</Label>
                      <Input type="email" placeholder="请输入电子邮箱" />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <h3>补充说明</h3>
                  </div>
                  <div className="space-y-2">
                    <Label>其他说明</Label>
                    <Textarea 
                      placeholder="如有其他需要说明的信息，请在此填写..." 
                      rows={4}
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-6 border-t">
                  <div className="flex items-start gap-3 mb-6">
                    <input type="checkbox" id="agree" className="mt-1" />
                    <label htmlFor="agree" className="text-sm text-gray-600">
                      我已阅读并同意
                      <a href="#" className="text-blue-600 hover:underline mx-1">《入驻协议》</a>
                      和
                      <a href="#" className="text-blue-600 hover:underline mx-1">《隐私政策》</a>
                    </label>
                  </div>
                  <div className="flex gap-4">
                    <Button 
                      type="submit" 
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      提交申请
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline"
                      className="flex-1"
                    >
                      重置表单
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Help Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="shadow-md">
            <CardContent className="pt-6">
              <h4 className="mb-4">温馨提示</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• 请确保填写的企业信息真实有效，我们将进行审核验证</li>
                <li>• 提交申请后，我们将在3个工作日内完成审核</li>
                <li>• 审核通过后，将通过短信和邮件通知您</li>
                <li>• 如有疑问，请联系客服：023-12345678</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
