import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, Star, MapPin, Clock, DollarSign, Video, Users } from 'lucide-react';
import { mockTutors, mockGroups } from '../../lib/mockData';
import { User, Group } from '../../types';
import { toast } from 'sonner@2.0.3';

export const StudentTutors = () => {
  const { language, currentUser } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTutor, setSelectedTutor] = useState<User | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showRecommendedModal, setShowRecommendedModal] = useState(false);
  const [recommendedTutor, setRecommendedTutor] = useState<User | null>(null);
  const [selectedFilter, setSelectedFilter] = useState({
    subject: 'all',
    availability: 'all',
    type: 'all'
  });

  // Get groups where current user is leader
  const leaderGroups = mockGroups.filter(g => g.leaderId === currentUser?.id && !g.tutorId);

  const filteredTutors = mockTutors.filter(tutor => {
    const matchesSearch = 
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.subjects?.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      tutor.expertise?.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedFilter.type === 'all' || 
      (selectedFilter.type === 'online' && tutor.isOnline) ||
      (selectedFilter.type === 'offline' && !tutor.isOnline);

    return matchesSearch && matchesType;
  });

  const handleViewDetails = (tutor: User) => {
    setSelectedTutor(tutor);
    setShowDetailsModal(true);
  };

  const handleRequestTutor = (tutor: User) => {
    if (leaderGroups.length === 0) {
      toast.error(language === 'vi' ? 'Không tìm thấy nhóm' : 'No groups found', {
        description: language === 'vi' 
          ? 'Bạn cần là trưởng nhóm để yêu cầu gia sư' 
          : 'You need to be a group leader to request a tutor'
      });
      return;
    }
    setSelectedTutor(tutor);
    setShowRequestModal(true);
  };

  const handleConfirmRequest = (groupId: string) => {
    toast.success(t('requestSent', language), {
      description: language === 'vi' 
        ? `Yêu cầu gia sư đã được gửi đến ${selectedTutor?.name}` 
        : `Request sent to ${selectedTutor?.name}`
    });
    setShowRequestModal(false);
  };

  const handleRecommend = () => {
    if (leaderGroups.length === 0) {
      toast.error(language === 'vi' ? 'Không tìm thấy nhóm' : 'No groups found', {
        description: language === 'vi' 
          ? 'Bạn cần là trưởng nhóm để yêu cầu gia sư' 
          : 'You need to be a group leader to request a tutor'
      });
      return;
    }
    
    // Simple recommendation based on user's goals
    const recommended = mockTutors.find(t => 
      t.subjects?.some(s => currentUser?.goals?.includes(s))
    ) || mockTutors[0];
    
    if (!recommended) {
      toast.error(language === 'vi' ? 'Không tìm thấy gia sư' : 'No tutors found', {
        description: language === 'vi' 
          ? 'Không tìm thấy gia sư phù hợp' 
          : 'Cannot find suitable tutors'
      });
      return;
    }
    
    setRecommendedTutor(recommended);
    setShowRecommendedModal(true);
  };

  const handleConfirmRecommended = (groupId: string) => {
    toast.success(t('requestSent', language), {
      description: language === 'vi' 
        ? `Yêu cầu gia sư đã được gửi đến ${recommendedTutor?.name}` 
        : `Request sent to ${recommendedTutor?.name}`
    });
    setShowRecommendedModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t('searchTutor', language)}</h1>
          <p className="text-gray-600">{t('fastSearch', language)}</p>
        </div>
        <Button onClick={handleRecommend} variant="outline">
          <Star className="w-4 h-4 mr-2" />
          {t('recommendedTutor', language)}
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder={language === 'vi' ? 'Tìm theo tên, môn học, chuyên môn...' : 'Search by name, subject, expertise...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-3 flex-wrap">
          <Select value={selectedFilter.type} onValueChange={(v) => setSelectedFilter({ ...selectedFilter, type: v })}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'vi' ? 'Tất cả' : 'All'}</SelectItem>
              <SelectItem value="online">{t('online', language)}</SelectItem>
              <SelectItem value="offline">{t('offline', language)}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tutors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTutors.length === 0 ? (
          <div className="col-span-3 text-center py-12">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">{t('noResults', language)}</p>
          </div>
        ) : (
          filteredTutors.map(tutor => (
            <Card key={tutor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={tutor.avatar} />
                    <AvatarFallback>{tutor.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{tutor.name}</CardTitle>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{tutor.rating}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {tutor.subjects?.slice(0, 3).map((subject, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{tutor.location}</span>
                  </div>
                  {tutor.isOnline && (
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      <span>{t('online', language)}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" onClick={() => handleViewDetails(tutor)} className="flex-1">
                    {t('viewDetails', language)}
                  </Button>
                  <Button onClick={() => handleRequestTutor(tutor)} className="flex-1">
                    {t('requestTutor', language)}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Tutor Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <Avatar className="w-16 h-16">
                <AvatarImage src={selectedTutor?.avatar} />
                <AvatarFallback>{selectedTutor?.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle className="text-2xl">{selectedTutor?.name}</DialogTitle>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{selectedTutor?.rating}</span>
                </div>
              </div>
            </div>
          </DialogHeader>

          <Tabs defaultValue="overview">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">{t('overview', language)}</TabsTrigger>
              <TabsTrigger value="availability">{t('availability', language)}</TabsTrigger>
              <TabsTrigger value="reviews">{t('reviews', language)}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div>
                <h3 className="mb-2">{t('expertise', language)}</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTutor?.expertise?.map((exp, idx) => (
                    <Badge key={idx}>{exp}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2">{t('subject', language)}</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTutor?.subjects?.map((sub, idx) => (
                    <Badge key={idx} variant="secondary">{sub}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2">{language === 'vi' ? 'Giới thiệu' : 'Bio'}</h3>
                <p className="text-gray-600">{selectedTutor?.bio}</p>
              </div>
            </TabsContent>

            <TabsContent value="availability" className="space-y-3">
              {selectedTutor?.availability?.map((slot, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Clock className="w-4 h-4" />
                  <span>{slot}</span>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="reviews">
              <p className="text-gray-500 text-center py-8">
                {language === 'vi' ? 'Chưa có đánh giá' : 'No reviews yet'}
              </p>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              {t('close', language)}
            </Button>
            <Button onClick={() => {
              setShowDetailsModal(false);
              handleRequestTutor(selectedTutor!);
            }}>
              {t('requestTutor', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Request Tutor Modal */}
      <Dialog open={showRequestModal} onOpenChange={setShowRequestModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('requestTutor', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? `Chọn nhóm để yêu cầu gia sư ${selectedTutor?.name}` 
                : `Select a group to request ${selectedTutor?.name}`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {leaderGroups.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                {language === 'vi' 
                  ? 'Bạn cần là trưởng nhóm để yêu cầu gia sư' 
                  : 'You need to be a group leader to request a tutor'}
              </p>
            ) : (
              leaderGroups.map(group => (
                <Card key={group.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4>{group.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{group.topic}</p>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                        <Users className="w-4 h-4" />
                        <span>{group.members.length} {language === 'vi' ? 'thành viên' : 'members'}</span>
                      </div>
                    </div>
                    <Button onClick={() => handleConfirmRequest(group.id)}>
                      {t('confirm', language)}
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequestModal(false)}>
              {t('cancel', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Recommended Tutor Modal */}
      <Dialog open={showRecommendedModal} onOpenChange={setShowRecommendedModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('recommendedTutor', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? 'Dựa trên hồ sơ của bạn, chúng tôi đề xuất gia sư sau. Chọn nhóm để gửi yêu cầu:' 
                : 'Based on your profile, we recommend this tutor. Select a group to send request:'}
            </DialogDescription>
          </DialogHeader>

          {recommendedTutor && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={recommendedTutor.avatar} />
                    <AvatarFallback>{recommendedTutor.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{recommendedTutor.name}</CardTitle>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{recommendedTutor.rating}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {recommendedTutor.subjects?.map((subject, idx) => (
                    <Badge key={idx} variant="secondary">{subject}</Badge>
                  ))}
                </div>
                <p className="text-sm text-gray-600">{recommendedTutor.bio}</p>
              </CardContent>
            </Card>
          )}

          <div className="space-y-2">
            <Label>{language === 'vi' ? 'Chọn nhóm:' : 'Select group:'}</Label>
            {leaderGroups.map(group => (
              <Card key={group.id} className="p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h4 className="text-sm">{group.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{group.topic}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <Users className="w-3 h-3" />
                      <span>{group.members.length} {language === 'vi' ? 'thành viên' : 'members'}</span>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => handleConfirmRecommended(group.id)}>
                    {t('confirm', language)}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRecommendedModal(false)}>
              {t('cancel', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};