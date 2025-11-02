import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';

export const StudentSettings = () => {
  const { language, currentUser } = useApp();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [groupInvites, setGroupInvites] = useState(true);
  const [tutorUpdates, setTutorUpdates] = useState(true);

  const handleSaveNotifications = () => {
    toast.success(language === 'vi' ? 'Đã lưu cài đặt thông báo' : 'Notification settings saved');
  };

  const handleSaveProfile = () => {
    toast.success(language === 'vi' ? 'Đã lưu thông tin cá nhân' : 'Profile information saved');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">{t('settings', language)}</h1>
        <p className="text-gray-600 mt-2">
          {language === 'vi' ? 'Quản lý cài đặt tài khoản và tùy chọn của bạn' : 'Manage your account settings and preferences'}
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'vi' ? 'Thông tin cá nhân' : 'Personal Information'}</CardTitle>
          <CardDescription>
            {language === 'vi' ? 'Cập nhật thông tin cá nhân của bạn' : 'Update your personal information'}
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
            <Label htmlFor="student-id">{language === 'vi' ? 'Mã số sinh viên' : 'Student ID'}</Label>
            <Input id="student-id" defaultValue={currentUser?.studentId} disabled />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="skills">{language === 'vi' ? 'Kỹ năng' : 'Skills'}</Label>
            <Input 
              id="skills" 
              placeholder={language === 'vi' ? 'Python, Java, Machine Learning...' : 'Python, Java, Machine Learning...'}
              defaultValue={currentUser?.skills?.join(', ')}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="goals">{language === 'vi' ? 'Mục tiêu học tập' : 'Learning Goals'}</Label>
            <Input 
              id="goals" 
              placeholder={language === 'vi' ? 'Data Science, Web Development...' : 'Data Science, Web Development...'}
              defaultValue={currentUser?.goals?.join(', ')}
            />
          </div>
          <Button onClick={handleSaveProfile}>
            {language === 'vi' ? 'Lưu thay đổi' : 'Save Changes'}
          </Button>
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
              <Label htmlFor="group-invites">{language === 'vi' ? 'Lời mời tham gia nhóm' : 'Group Invitations'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Thông báo khi được mời vào nhóm' : 'Notify when invited to groups'}
              </p>
            </div>
            <Switch 
              id="group-invites" 
              checked={groupInvites} 
              onCheckedChange={setGroupInvites}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="tutor-updates">{language === 'vi' ? 'Cập nhật từ Tutor' : 'Tutor Updates'}</Label>
              <p className="text-sm text-gray-500">
                {language === 'vi' ? 'Thông báo về lịch học và tài liệu mới' : 'Notifications about schedules and new materials'}
              </p>
            </div>
            <Switch 
              id="tutor-updates" 
              checked={tutorUpdates} 
              onCheckedChange={setTutorUpdates}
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
