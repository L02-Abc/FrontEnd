import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { MessageSquare, Star } from 'lucide-react';
import { mockFeedback, mockGroups } from '../../lib/mockData';

export const TutorFeedback = () => {
  const { language, currentUser } = useApp();
  const [filterGroup, setFilterGroup] = useState('all');

  const tutorFeedback = mockFeedback.filter(f => f.tutorId === currentUser?.id);
  const managedGroups = mockGroups.filter(g => g.tutorId === currentUser?.id);
  
  const filteredFeedback = filterGroup === 'all'
    ? tutorFeedback
    : tutorFeedback.filter(f => f.groupId === filterGroup);

  const avgSessionQuality = tutorFeedback.length > 0
    ? (tutorFeedback.reduce((sum, f) => sum + f.sessionQuality, 0) / tutorFeedback.length).toFixed(1)
    : '0.0';

  const avgTutorQuality = tutorFeedback.length > 0
    ? (tutorFeedback.reduce((sum, f) => sum + f.tutorQuality, 0) / tutorFeedback.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{t('feedbackHistory', language)}</h1>
        <p className="text-gray-600">
          {language === 'vi' ? 'Xem phản hồi từ sinh viên' : 'View feedback from students'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{language === 'vi' ? 'Tổng phản hồi' : 'Total Feedback'}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl">{tutorFeedback.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('sessionQuality', language)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <p className="text-3xl">{avgSessionQuality}</p>
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('tutorQuality', language)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <p className="text-3xl">{avgTutorQuality}</p>
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <Label>{language === 'vi' ? 'Lọc theo nhóm:' : 'Filter by group:'}</Label>
        <Select value={filterGroup} onValueChange={setFilterGroup}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder={language === 'vi' ? 'Tất cả nhóm' : 'All groups'} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === 'vi' ? 'Tất cả nhóm' : 'All groups'}</SelectItem>
            {managedGroups.map(group => (
              <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Feedback List */}
      <div className="space-y-4">
        {filteredFeedback.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">{t('noFeedback', language)}</p>
            </CardContent>
          </Card>
        ) : (
          filteredFeedback.map(feedback => (
            <Card key={feedback.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{feedback.groupName}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {language === 'vi' ? 'Từ:' : 'From:'} {feedback.studentName}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {feedback.createdAt.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Label className="text-sm text-gray-600">{t('sessionQuality', language)}</Label>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < feedback.sessionQuality
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2">{feedback.sessionQuality}/5</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <Label className="text-sm text-gray-600">{t('tutorQuality', language)}</Label>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < feedback.tutorQuality
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2">{feedback.tutorQuality}/5</span>
                    </div>
                  </div>
                </div>

                {feedback.comments && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <Label className="text-sm text-gray-600">{t('comments', language)}</Label>
                    <p className="text-gray-700 mt-2">&quot;{feedback.comments}&quot;</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Info */}
      {tutorFeedback.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            💡 {language === 'vi' 
              ? `Bạn đã nhận được ${tutorFeedback.length} phản hồi với đánh giá trung bình ${avgTutorQuality}/5.0. Tiếp tục duy trì chất lượng giảng dạy!` 
              : `You've received ${tutorFeedback.length} feedback with an average rating of ${avgTutorQuality}/5.0. Keep up the excellent work!`}
          </p>
        </div>
      )}
    </div>
  );
};