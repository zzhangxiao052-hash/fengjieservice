import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Upload, FileText, Trash2 } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface Resume {
  id: string;
  name: string;
  url: string;
}

export function UserCenterDialog() {
  const [resumes, setResumes] = useState<Resume[]>([
    { id: '1', name: '简历_张三.pdf', url: '/resumes/resume_zhangsan.pdf' },
    { id: '2', name: '简历_李四.docx', url: '/resumes/resume_lisi.docx' },
    { id: '3', name: '简历_王五.pdf', url: '/resumes/resume_wangwu.pdf' },
  ]);
  const [newResume, setNewResume] = useState<File | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setNewResume(event.target.files[0]);
    }
  };

  const handleUploadResume = () => {
    if (newResume && resumes.length < 3) {
      // In a real application, you would upload the file to a server
      // and get a URL. For now, we'll simulate it.
      const newId = String(resumes.length + 1);
      const newResumeEntry: Resume = {
        id: newId,
        name: newResume.name,
        url: '/resumes/' + newResume.name, // Placeholder URL
      };
      setResumes([...resumes, newResumeEntry]);
      setNewResume(null);
      alert('简历上传成功！');
    } else if (resumes.length >= 3) {
      alert('最多只能上传3份简历。');
    } else {
      alert('请选择要上传的简历文件。');
    }
  };

  const handleDeleteResume = (id: string) => {
    setResumes(resumes.filter(resume => resume.id !== id));
    alert('简历删除成功！');
  };

  const handleViewResume = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="w-full justify-start">用户中心</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>用户中心</DialogTitle>
          <DialogDescription>
            管理您的简历文件。最多可上传3份简历。
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Label htmlFor="resume-upload" className="text-left">
            上传简历 ({resumes.length}/3)
          </Label>
          <div className="flex items-center space-x-2">
            <Input id="resume-upload" type="file" onChange={handleFileUpload} disabled={resumes.length >= 3} />
            <Button onClick={handleUploadResume} disabled={!newResume || resumes.length >= 3}>
              <Upload className="mr-2 h-4 w-4" /> 上传
            </Button>
          </div>

          <h3 className="text-lg font-semibold mt-4">已上传简历</h3>
          {resumes.length === 0 ? (
            <p className="text-gray-500">暂无简历。</p>
          ) : (
            <div className="space-y-2">
              {resumes.map((resume) => (
                <div key={resume.id} className="flex items-center justify-between p-2 border rounded-md">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <span>{resume.name}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewResume(resume.url)}>
                      查看
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteResume(resume.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="button" onClick={() => { /* Close dialog logic here if needed */ }}>关闭</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
