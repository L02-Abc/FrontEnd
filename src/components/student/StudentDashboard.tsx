import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Users, BookOpen, FileText, Bell, UserPlus } from 'lucide-react';
import { mockGroups, mockNotifications, mockStudents } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

export const StudentDashboard = ({ onNavigate }: StudentDashboardProps) => {
  const { language, currentUser } = useApp();
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(true); // Set to false if not yet registered
  const [signUpData, setSignUpData] = useState({
    skills: '',
    aspirations: '',
    goals: '',
  });

  const studentGroups = mockGroups.filter(g => 
    g.members.includes(currentUser?.id || '')
  );

  const recentNotifications = mockNotifications
    .filter(n => n.userId === currentUser?.id)
    .slice(0, 3);

  const handleSignUp = () => {
    // Simulate sign up
    if (!signUpData.skills || !signUpData.goals) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all required fields'
      });
      return;
    }

    setTimeout(() => {
      setIsRegistered(true);
      setShowSignUpModal(false);
      toast.success(t('success', language), {
        description: language === 'vi' ? 'Đăng ký chương trình thành công!' : 'Successfully registered for the program!'
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{t('dashboard', language)}</h1>
        <p className="text-gray-600">
          {language === 'vi' 
            ? `Chào mừng trở lại, ${currentUser?.name}!` 
            : `Welcome back, ${currentUser?.name}!`}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {!isRegistered && (
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <UserPlus className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle className="text-lg">{t('joinProgram', language)}</CardTitle>
              <CardDescription>
                {language === 'vi' 
                  ? 'Đăng ký để tham gia chương trình' 
                  : 'Register to join the program'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setShowSignUpModal(true)} className="w-full">
                {language === 'vi' ? 'Đăng ký ngay' : 'Sign Up Now'}
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('student-groups')}>
          <CardHeader>
            <Users className="w-8 h-8 text-blue-600 mb-2" />
            <CardTitle className="text-lg">{t('myGroups', language)}</CardTitle>
            <CardDescription>
              {studentGroups.length} {language === 'vi' ? 'nhóm' : 'groups'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {studentGroups.slice(0, 2).map(group => (
                <div key={group.id} className="text-sm text-gray-600">
                  • {group.name}
                </div>
              ))}
              {studentGroups.length === 0 && (
                <p className="text-sm text-gray-500">
                  {language === 'vi' ? 'Chưa tham gia nhóm nào' : 'No groups yet'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('student-tutors')}>
          <CardHeader>
            <BookOpen className="w-8 h-8 text-green-600 mb-2" />
            <CardTitle className="text-lg">{t('findTutors', language)}</CardTitle>
            <CardDescription>
              {language === 'vi' ? 'Tìm kiếm gia sư phù hợp' : 'Find suitable tutors'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              {t('search', language)}
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('student-documents')}>
          <CardHeader>
            <FileText className="w-8 h-8 text-purple-600 mb-2" />
            <CardTitle className="text-lg">{t('documents', language)}</CardTitle>
            <CardDescription>
              {language === 'vi' ? 'Tài liệu học tập' : 'Study materials'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              {t('viewDetails', language)}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            <CardTitle>{t('recentNotifications', language)}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {recentNotifications.length === 0 ? (
            <p className="text-gray-500 text-center py-8">{t('noNotifications', language)}</p>
          ) : (
            <div className="space-y-3">
              {recentNotifications.map(notif => (
                <div key={notif.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm">{notif.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{notif.message}</p>
                    <span className="text-xs text-gray-400 mt-1">
                      {notif.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1" />
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sign Up Modal */}
      <Dialog open={showSignUpModal} onOpenChange={setShowSignUpModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('signUpForProgram', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? 'Hoàn tất thông tin để tham gia chương trình' 
                : 'Complete your information to join the program'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{t('name', language)}</Label>
              <Input value={currentUser?.name} disabled />
            </div>
            <div>
              <Label>{t('studentId', language)}</Label>
              <Input value={currentUser?.studentId || '2012345'} disabled />
            </div>
            <div>
              <Label>{t('gender', language)}</Label>
              <Input value={currentUser?.gender || 'Nam'} disabled />
            </div>
            <div>
              <Label>{t('skills', language)} *</Label>
              <Input
                placeholder={language === 'vi' ? 'VD: Python, Java, C++' : 'e.g., Python, Java, C++'}
                value={signUpData.skills}
                onChange={(e) => setSignUpData({ ...signUpData, skills: e.target.value })}
              />
            </div>
            <div>
              <Label>{t('aspirations', language)}</Label>
              <Input
                placeholder={language === 'vi' ? 'Nguyện vọng học tập' : 'Your aspirations'}
                value={signUpData.aspirations}
                onChange={(e) => setSignUpData({ ...signUpData, aspirations: e.target.value })}
              />
            </div>
            <div>
              <Label>{t('goals', language)} *</Label>
              <Textarea
                placeholder={language === 'vi' ? 'Mục tiêu học tập của bạn' : 'Your learning goals'}
                value={signUpData.goals}
                onChange={(e) => setSignUpData({ ...signUpData, goals: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSignUpModal(false)}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleSignUp}>
              {t('confirm', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
