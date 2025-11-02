import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';
import { X } from 'lucide-react';

export const TutorSettings = () => {
  const { language, currentUser } = useApp();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [requestNotifications, setRequestNotifications] = useState(true);
  const [feedbackNotifications, setFeedbackNotifications] = useState(true);
  const [subjects, setSubjects] = useState<string[]>(currentUser?.subjects || []);
  const [newSubject, setNewSubject] = useState('');

  const handleSaveNotifications = () => {
    toast.success(language === 'vi' ? 'Đã lưu cài đặt thông báo' : 'Notification settings saved');
  };

  const handleSaveProfile = () => {
    toast.success(language === 'vi' ? 'Đã lưu thông tin cá nhân' : 'Profile information saved');
  };

  const addSubject = () => {
    if (newSubject.trim() && !subjects.includes(newSubject.trim())) {
      setSubjects([...subjects, newSubject.trim()]);
      setNewSubject('');
    }
  };

  const removeSubject = (subject: string) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">{t('settings', language)}</h1>
        <p className="text-gray-600 mt-2">
          {language === 'vi' ? 'Quản lý hồ sơ giảng dạy và cài đặt tài khoản' : 'Manage your teaching profile and account settings'}
        </p>
      </div>

      {/* Tutor Profile */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'vi' ? 'Hồ sơ Tutor' : 'Tutor Profile'}</CardTitle>
          <CardDescription>
            {language === 'vi' ? 'Thông tin này sẽ hiển thị cho sinh viên' : 'This information will be visible to students'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">{language === 'vi' ? 'Họ và tên' : 'Full Name'}</Label>
            <Input id="name" defaultValue={currentUser?.name} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={currentUser?.email} disabled />
            <p className="text-xs text-gray-500">
              {language === 'vi' ? 'Email được đồng bộ từ HCMUT SSO' : 'Email is synced from HCMUT SSO'}
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bio">{language === 'vi' ? 'Giới thiệu' : 'Bio'}</Label>
            <Textarea 
              id="bio" 
              rows={4}
              placeholder={language === 'vi' ? 'Giới thiệu về bản thân, kinh nghiệm giảng dạy...' : 'Tell students about yourself, your teaching experience...'}
              defaultValue={currentUser?.bio}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subjects">{language === 'vi' ? 'Môn học giảng dạy' : 'Teaching Subjects'}</Label>
            <div className="flex gap-2">
              <Input 
                id="subjects" 
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSubject()}
                placeholder={language === 'vi' ? 'Thêm môn học...' : 'Add subject...'}
              />
              <Button type="button" onClick={addSubject}>
                {language === 'vi' ? 'Thêm' : 'Add'}
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {subjects.map((subject) => (
                <Badge key={subject} variant="secondary" className="gap-1">
                  {subject}
                  <button onClick={() => removeSubject(subject)} className="ml-1 hover:text-destructive">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="expertise">{language === 'vi' ? 'Chuyên môn' : 'Expertise'}</Label>
            <Input 
              id="expertise" 
              placeholder={language === 'vi' ? 'Deep Learning, Computer Vision...' : 'Deep Learning, Computer Vision...'}
              defaultValue={currentUser?.expertise?.join(', ')}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location">{language === 'vi' ? 'Địa điểm' : 'Location'}</Label>
            <Input 
              id="location" 
              placeholder={language === 'vi' ? 'HCMUT - Tòa CS, Online...' : 'HCMUT - CS Building, Online...'}
              defaultValue={currentUser?.location}
            />
          </div>
          <Button onClick={handleSaveProfile}>
            {language === 'vi' ? 'Lưu thay đổi' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>

      {/* Availability Settings */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'vi' ? 'Lịch trống' : 'Availability'}</CardTitle>
          <CardDescription>
            {language === 'vi' ? 'Cập nhật thời gian bạn có thể dạy' : 'Update your teaching availability'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>{language === 'vi' ? 'Thời gian có thể dạy' : 'Available Time Slots'}</Label>
            <div className="space-y-2">
              {currentUser?.availability?.map((slot, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input value={slot} readOnly />
                  <Button variant="ghost" size="icon">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline">
              {language === 'vi' ? 'Thêm khung giờ' : 'Add Time Slot'}
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="online-teaching">{language === 'vi' ? 'Dạy trực tuyến' : 'Online Teaching'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Cho phép dạy qua video call' : 'Allow teaching via video call'}
              </p>
            </div>
            <Switch 
              id="online-teaching" 
              defaultChecked={currentUser?.isOnline}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>{t('notifications', language)}</CardTitle>
          <CardDescription>
            {language === 'vi' ? 'Cấu hình thông báo bạn muốn nhận' : 'Configure which notifications you want to receive'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-notif">{language === 'vi' ? 'Thông báo Email' : 'Email Notifications'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Nhận thông báo qua email' : 'Receive notifications via email'}
              </p>
            </div>
            <Switch 
              id="email-notif" 
              checked={emailNotifications} 
              onCheckedChange={setEmailNotifications}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-notif">{language === 'vi' ? 'Thông báo đẩy' : 'Push Notifications'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Nhận thông báo trên trình duyệt' : 'Receive browser push notifications'}
              </p>
            </div>
            <Switch 
              id="push-notif" 
              checked={pushNotifications} 
              onCheckedChange={setPushNotifications}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="request-notif">{language === 'vi' ? 'Yêu cầu dạy kèm mới' : 'New Tutor Requests'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Thông báo khi có yêu cầu dạy kèm' : 'Notify when students request tutoring'}
              </p>
            </div>
            <Switch 
              id="request-notif" 
              checked={requestNotifications} 
              onCheckedChange={setRequestNotifications}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="feedback-notif">{language === 'vi' ? 'Phản hồi mới' : 'New Feedback'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Thông báo khi nhận phản hồi từ sinh viên' : 'Notify when receiving student feedback'}
              </p>
            </div>
            <Switch 
              id="feedback-notif" 
              checked={feedbackNotifications} 
              onCheckedChange={setFeedbackNotifications}
            />
          </div>
          <Button onClick={handleSaveNotifications}>
            {language === 'vi' ? 'Lưu cài đặt' : 'Save Settings'}
          </Button>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'vi' ? 'Bảo mật & Quyền riêng tư' : 'Privacy & Security'}</CardTitle>
          <CardDescription>
            {language === 'vi' ? 'Quản lý cài đặt bảo mật tài khoản' : 'Manage your account security settings'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{language === 'vi' ? 'Mật khẩu' : 'Password'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Quản lý qua HCMUT SSO' : 'Managed via HCMUT SSO'}
              </p>
            </div>
            <Button variant="outline" disabled>
              {language === 'vi' ? 'Đổi mật khẩu' : 'Change Password'}
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{language === 'vi' ? 'Xác thực hai yếu tố' : 'Two-Factor Authentication'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Quản lý qua HCMUT SSO' : 'Managed via HCMUT SSO'}
              </p>
            </div>
            <Button variant="outline" disabled>
              {language === 'vi' ? 'Cấu hình' : 'Configure'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
