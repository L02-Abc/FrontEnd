import React from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Clock, Users, Calendar, MessageSquare } from 'lucide-react';
import { mockRequests, mockGroups, mockSchedules, mockFeedback } from '../../lib/mockData';

interface TutorDashboardProps {
  onNavigate: (page: string) => void;
}

export const TutorDashboard = ({ onNavigate }: TutorDashboardProps) => {
  const { language, currentUser } = useApp();

  // Get tutor's data
  const pendingRequests = mockRequests.filter(r => 
    r.tutorId === currentUser?.id && r.status === 'pending'
  );

  const managedGroups = mockGroups.filter(g => g.tutorId === currentUser?.id);

  const today = new Date().toISOString().split('T')[0];
  const todaySchedules = mockSchedules.filter(s => 
    s.date === today && managedGroups.some(g => g.id === s.groupId)
  );

  const recentFeedback = mockFeedback
    .filter(f => f.tutorId === currentUser?.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);

  const avgRating = recentFeedback.length > 0
    ? (recentFeedback.reduce((sum, f) => sum + f.tutorQuality, 0) / recentFeedback.length).toFixed(1)
    : '0.0';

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow border-orange-200 bg-orange-50"
          onClick={() => onNavigate('tutor-manage-class')}
        >
          <CardHeader>
            <Clock className="w-8 h-8 text-orange-600 mb-2" />
            <CardTitle className="text-lg">{t('pendingRequests', language)}</CardTitle>
            <CardDescription>
              {pendingRequests.length} {language === 'vi' ? 'yêu cầu' : 'requests'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {pendingRequests.slice(0, 2).map(req => (
                <div key={req.id} className="text-sm text-gray-600">
                  • {req.groupName}
                </div>
              ))}
              {pendingRequests.length === 0 && (
                <p className="text-sm text-gray-500">
                  {language === 'vi' ? 'Không có yêu cầu mới' : 'No pending requests'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('tutor-manage-class')}
        >
          <CardHeader>
            <Users className="w-8 h-8 text-blue-600 mb-2" />
            <CardTitle className="text-lg">{t('managedGroups', language)}</CardTitle>
            <CardDescription>
              {managedGroups.length} {language === 'vi' ? 'nhóm' : 'groups'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {managedGroups.slice(0, 2).map(group => (
                <div key={group.id} className="text-sm text-gray-600">
                  • {group.name}
                </div>
              ))}
              {managedGroups.length === 0 && (
                <p className="text-sm text-gray-500">
                  {language === 'vi' ? 'Chưa quản lý nhóm nào' : 'No groups yet'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('tutor-feedback')}
        >
          <CardHeader>
            <MessageSquare className="w-8 h-8 text-purple-600 mb-2" />
            <CardTitle className="text-lg">{t('recentFeedback', language)}</CardTitle>
            <CardDescription>
              {language === 'vi' ? 'Đánh giá trung bình:' : 'Average rating:'} {avgRating}/5.0
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentFeedback.slice(0, 2).map(fb => (
                <div key={fb.id} className="text-sm text-gray-600">
                  • {fb.groupName} - {fb.tutorQuality}⭐
                </div>
              ))}
              {recentFeedback.length === 0 && (
                <p className="text-sm text-gray-500">
                  {language === 'vi' ? 'Chưa có phản hồi' : 'No feedback yet'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule Details */}
      {todaySchedules.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('todaySchedule', language)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedules.map(schedule => {
                const group = managedGroups.find(g => g.id === schedule.groupId);
                return (
                  <div key={schedule.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="flex items-center gap-2">
                        {schedule.title}
                        <Badge variant={schedule.isOnline ? 'default' : 'secondary'}>
                          {schedule.isOnline ? t('online', language) : t('offline', language)}
                        </Badge>
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">{group?.name}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span>⏰ {schedule.startTime} - {schedule.endTime}</span>
                        {schedule.isOnline ? (
                          <span>🔗 {schedule.meetingLink}</span>
                        ) : (
                          <span>📍 {schedule.room}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Feedback */}
      {recentFeedback.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('recentFeedback', language)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentFeedback.map(fb => (
                <div key={fb.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4>{fb.groupName}</h4>
                      <p className="text-sm text-gray-600">{fb.studentName}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge>
                        {language === 'vi' ? 'Buổi học:' : 'Session:'} {fb.sessionQuality}⭐
                      </Badge>
                      <Badge variant="secondary">
                        {language === 'vi' ? 'Gia sư:' : 'Tutor:'} {fb.tutorQuality}⭐
                      </Badge>
                    </div>
                  </div>
                  {fb.comments && (
                    <p className="text-sm text-gray-600 italic">&quot;{fb.comments}&quot;</p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {fb.createdAt.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-900">
          ✨ {language === 'vi' 
            ? `Bạn đang quản lý ${managedGroups.length} nhóm với ${managedGroups.reduce((sum, g) => sum + g.members.length, 0)} sinh viên. Tiếp tục phát huy!` 
            : `You're managing ${managedGroups.length} groups with ${managedGroups.reduce((sum, g) => sum + g.members.length, 0)} students. Keep up the great work!`}
        </p>
      </div>
    </div>
  );
};
