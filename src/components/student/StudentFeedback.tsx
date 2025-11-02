import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Star, MessageSquare } from 'lucide-react';
import { mockGroups } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

export const StudentFeedback = () => {
  const { language, currentUser } = useApp();
  const [selectedGroup, setSelectedGroup] = useState('');
  const [sessionQuality, setSessionQuality] = useState(0);
  const [tutorQuality, setTutorQuality] = useState(0);
  const [comments, setComments] = useState('');

  // Get groups with tutors where user is a member
  const groupsWithTutors = mockGroups.filter(g => 
    g.members.includes(currentUser?.id || '') && g.tutorId
  );

  const handleSubmit = () => {
    if (!selectedGroup) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng chọn nhóm' : 'Please select a group'
      });
      return;
    }

    if (sessionQuality === 0 || tutorQuality === 0) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng đánh giá chất lượng' : 'Please rate the quality'
      });
      return;
    }

    // Simulate sending feedback
    setTimeout(() => {
      toast.success(t('feedbackSent', language), {
        description: language === 'vi' ? 'Cảm ơn bạn đã gửi phản hồi!' : 'Thank you for your feedback!'
      });
      
      // Reset form
      setSelectedGroup('');
      setSessionQuality(0);
      setTutorQuality(0);
      setComments('');
    }, 500);
  };

  const RatingStars = ({ 
    rating, 
    onChange 
  }: { 
    rating: number; 
    onChange: (rating: number) => void;
  }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="focus:outline-none"
        >
          <Star
            className={`w-8 h-8 transition-colors ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{t('sendFeedback', language)}</h1>
        <p className="text-gray-600">
          {language === 'vi' 
            ? 'Đánh giá buổi học và gia sư của bạn' 
            : 'Rate your session and tutor'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('feedback', language)}</CardTitle>
            <CardDescription>
              {language === 'vi' 
                ? 'Phản hồi của bạn giúp cải thiện chất lượng dịch vụ' 
                : 'Your feedback helps improve our service quality'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Select Group */}
            <div className="space-y-2">
              <Label>{language === 'vi' ? 'Chọn nhóm' : 'Select Group'} *</Label>
              <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'vi' ? 'Chọn nhóm...' : 'Select a group...'} />
                </SelectTrigger>
                <SelectContent>
                  {groupsWithTutors.length === 0 ? (
                    <div className="px-2 py-4 text-center text-sm text-gray-500">
                      {language === 'vi' ? 'Chưa có nhóm nào với gia sư' : 'No groups with tutors yet'}
                    </div>
                  ) : (
                    groupsWithTutors.map(group => (
                      <SelectItem key={group.id} value={group.id}>
                        {group.name} - {group.tutorName}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Session Quality Rating */}
            <div className="space-y-2">
              <Label>{t('sessionQuality', language)} *</Label>
              <RatingStars rating={sessionQuality} onChange={setSessionQuality} />
              {sessionQuality > 0 && (
                <p className="text-sm text-gray-600">
                  {sessionQuality === 5 && (language === 'vi' ? 'Xuất sắc' : 'Excellent')}
                  {sessionQuality === 4 && (language === 'vi' ? 'Tốt' : 'Good')}
                  {sessionQuality === 3 && (language === 'vi' ? 'Trung bình' : 'Average')}
                  {sessionQuality === 2 && (language === 'vi' ? 'Cần cải thiện' : 'Needs Improvement')}
                  {sessionQuality === 1 && (language === 'vi' ? 'Kém' : 'Poor')}
                </p>
              )}
            </div>

            {/* Tutor Quality Rating */}
            <div className="space-y-2">
              <Label>{t('tutorQuality', language)} *</Label>
              <RatingStars rating={tutorQuality} onChange={setTutorQuality} />
              {tutorQuality > 0 && (
                <p className="text-sm text-gray-600">
                  {tutorQuality === 5 && (language === 'vi' ? 'Xuất sắc' : 'Excellent')}
                  {tutorQuality === 4 && (language === 'vi' ? 'Tốt' : 'Good')}
                  {tutorQuality === 3 && (language === 'vi' ? 'Trung bình' : 'Average')}
                  {tutorQuality === 2 && (language === 'vi' ? 'Cần cải thiện' : 'Needs Improvement')}
                  {tutorQuality === 1 && (language === 'vi' ? 'Kém' : 'Poor')}
                </p>
              )}
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <Label>{t('comments', language)}</Label>
              <Textarea
                placeholder={language === 'vi' ? 'Chia sẻ thêm về trải nghiệm của bạn...' : 'Share more about your experience...'}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={5}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <Button 
                onClick={handleSubmit}
                disabled={groupsWithTutors.length === 0}
                className="flex-1"
              >
                {t('send', language)}
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setSelectedGroup('');
                  setSessionQuality(0);
                  setTutorQuality(0);
                  setComments('');
                }}
              >
                {t('cancel', language)}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <MessageSquare className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle className="text-lg">
                {language === 'vi' ? 'Tại sao phản hồi quan trọng?' : 'Why Feedback Matters?'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <p>
                {language === 'vi' 
                  ? '• Giúp gia sư cải thiện phương pháp giảng dạy' 
                  : '• Helps tutors improve their teaching methods'}
              </p>
              <p>
                {language === 'vi' 
                  ? '• Hỗ trợ sinh viên khác chọn gia sư phù hợp' 
                  : '• Helps other students choose suitable tutors'}
              </p>
              <p>
                {language === 'vi' 
                  ? '• Nâng cao chất lượng chương trình' 
                  : '• Improves program quality'}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <p className="text-sm text-blue-900">
                💡 {language === 'vi' 
                  ? 'Phản hồi của bạn được mã hóa và chỉ chia sẻ với gia sư một cách ẩn danh.' 
                  : 'Your feedback is encrypted and shared with tutors anonymously.'}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
