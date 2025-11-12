import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { X } from 'lucide-react';

export function AccountManagementDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentAccount, setCurrentAccount] = useState('user@example.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password requirements state
  const [hasMinLength, setHasMinLength] = useState(false);
  const [hasUpperCase, setHasUpperCase] = useState(false);
  const [hasLowerCase, setHasLowerCase] = useState(false);
  const [hasNumber, setHasNumber] = useState(false);

  const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value;
    setNewPassword(password);
    setHasMinLength(password.length >= 8);
    setHasUpperCase(/[A-Z]/.test(password));
    setHasLowerCase(/[a-z]/.test(password));
    setHasNumber(/\d/.test(password));
  };

  const handleConfirmModification = () => {
    // Implement password change logic here
    if (newPassword !== confirmPassword) {
      alert('新密码和确认密码不一致！');
      return;
    }
    // Further validation and API call would go here
    alert('密码修改成功！');
    // Close dialog or reset form
  };

  const passwordRequirementsMet = [
    hasMinLength,
    hasUpperCase,
    hasLowerCase,
    hasNumber,
  ].filter(Boolean).length >= 3;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="w-full justify-start" onClick={() => setIsOpen(true)}>账号管理</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>账号管理</DialogTitle>
          <DialogDescription>
            管理您的账号信息和修改密码。
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="current-account" className="text-right">当前账号</Label>
            <Input id="current-account" value={currentAccount} readOnly className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="current-password" className="text-right">当前密码</Label>
            <Input id="current-password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="new-password" className="text-right">新密码</Label>
            <Input id="new-password" type="password" value={newPassword} onChange={handleNewPasswordChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="confirm-password" className="text-right">确认密码</Label>
            <Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="col-span-3" />
          </div>

          <div className="mt-4 p-4 border rounded-md">
            <h3 className="text-md font-semibold mb-2">密码要求 (至少满足3种条件):</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className={`flex items-center ${hasMinLength ? 'text-green-600' : 'text-red-600'}`}>
                <X className="h-4 w-4 mr-1" /> 至少8个字符
              </div>
              <div className={`flex items-center ${hasUpperCase ? 'text-green-600' : 'text-red-600'}`}>
                <X className="h-4 w-4 mr-1" /> 包含大写字母
              </div>
              <div className={`flex items-center ${hasLowerCase ? 'text-green-600' : 'text-red-600'}`}>
                <X className="h-4 w-4 mr-1" /> 包含小写字母
              </div>
              <div className={`flex items-center ${hasNumber ? 'text-green-600' : 'text-red-600'}`}>
                <X className="h-4 w-4 mr-1" /> 包含数字
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>取消</Button>
          <Button onClick={handleConfirmModification} disabled={!passwordRequirementsMet || newPassword !== confirmPassword || newPassword.length === 0}>确认修改</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}