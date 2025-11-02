import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Users, Check, X, Calendar, FileText, Settings, Upload, BookOpen, Edit, StickyNote, File, Plus, Trash2, Clock } from 'lucide-react';
import { mockRequests, mockClasses, mockSchedules, mockDocuments } from '../../lib/mockData';
import { TutorRequest, Class } from '../../types';
import { toast } from 'sonner@2.0.3';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export const TutorManageClass = () => {
  const { language, currentUser } = useApp();
  const [requests, setRequests] = useState<TutorRequest[]>(mockRequests);
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [showClassModal, setShowClassModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleAction, setScheduleAction] = useState<'create' | 'remove' | 'adjust'>('create');
  const [uploadType, setUploadType] = useState<'document' | 'note'>('document');
  const [uploadData, setUploadData] = useState({
    name: '',
    content: '',
  });
  const [scheduleData, setScheduleData] = useState({
    title: '',
    date: '',
    startTime: '',
    endTime: '',
    isOnline: true,
    meetingLink: '',
    room: '',
  });

  const pendingRequests = requests.filter(r => 
    r.tutorId === currentUser?.id && r.status === 'pending'
  );

  const acceptedClasses = classes.filter(c => c.tutorId === currentUser?.id);

  const handleAcceptRequest = (request: TutorRequest) => {
    // Create a new class from the accepted request
    const newClass: Class = {
      id: `class-${Date.now()}`,
      groupId: request.groupId,
      name: request.groupName,
      topic: request.topic || '',
      description: '',
      leaderId: request.studentId,
      leaderName: request.studentName,
      members: [request.studentId],
      tutorId: currentUser?.id || '',
      tutorName: currentUser?.name || '',
      createdAt: new Date(),
      acceptedAt: new Date(),
      status: 'active'
    };

    setClasses([...classes, newClass]);
    
    // Update request status
    setRequests(requests.map(r => 
      r.id === request.id ? { ...r, status: 'accepted' } : r
    ));

    toast.success(t('success', language), {
      description: language === 'vi' 
        ? `Đã chấp nhận yêu cầu từ ${request.studentName}` 
        : `Accepted request from ${request.studentName}`
    });
  };

  const handleRejectRequest = (request: TutorRequest) => {
    setRequests(requests.map(r => 
      r.id === request.id ? { ...r, status: 'rejected' } : r
    ));

    toast.success(t('success', language), {
      description: language === 'vi' 
        ? `Đã từ chối yêu cầu từ ${request.studentName}` 
        : `Rejected request from ${request.studentName}`
    });
  };

  const handleViewClass = (cls: Class) => {
    setSelectedClass(cls);
    setShowClassModal(true);
  };

  const handleUploadDocument = (cls: Class, type: 'document' | 'note') => {
    setSelectedClass(cls);
    setUploadType(type);
    setShowUploadModal(true);
  };

  const handleConfirmUpload = () => {
    if (!uploadData.name) {
      toast.error(language === 'vi' ? 'Vui lòng nhập tên' : 'Please enter a name');
      return;
    }

    toast.success(t('success', language), {
      description: language === 'vi' 
        ? `Đã tải lên ${uploadType === 'note' ? 'ghi chú' : 'tài liệu'} cho ${selectedClass?.name}` 
        : `Uploaded ${uploadType === 'note' ? 'note' : 'document'} for ${selectedClass?.name}`
    });
    
    setShowUploadModal(false);
    setUploadData({ name: '', content: '' });
  };

  const handleManageSchedule = (cls: Class, action: 'create' | 'remove' | 'adjust') => {
    setSelectedClass(cls);
    setScheduleAction(action);
    setShowScheduleModal(true);
  };

  const handleConfirmSchedule = () => {
    if (scheduleAction === 'create') {
      if (!scheduleData.title || !scheduleData.date || !scheduleData.startTime || !scheduleData.endTime) {
        toast.error(language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all fields');
        return;
      }
      toast.success(t('success', language), {
        description: language === 'vi' ? `Đã tạo lịch học mới cho ${selectedClass?.name}` : `Created new schedule for ${selectedClass?.name}`
      });
    } else if (scheduleAction === 'remove') {
      toast.success(t('success', language), {
        description: language === 'vi' ? `Đã xóa lịch học cho ${selectedClass?.name}` : `Removed schedule for ${selectedClass?.name}`
      });
    } else {
      toast.success(t('success', language), {
        description: language === 'vi' ? `Đã điều chỉnh lịch học cho ${selectedClass?.name}` : `Adjusted schedule for ${selectedClass?.name}`
      });
    }
    
    setShowScheduleModal(false);
    setScheduleData({
      title: '',
      date: '',
      startTime: '',
      endTime: '',
      isOnline: true,
      meetingLink: '',
      room: '',
    });
  };

  const getClassSchedules = (classId: string) => {
    return mockSchedules.filter(s => s.groupId === classId);
  };

  const getClassDocuments = (classId: string) => {
    return mockDocuments.filter(d => d.classId === classId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{t('manageClass', language)}</h1>
        <p className="text-gray-600">
          {language === 'vi' 
            ? 'Quản lý yêu cầu và nhóm học của bạn' 
            : 'Manage your requests and study groups'}
        </p>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">
            {t('pending', language)}
            {pendingRequests.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {pendingRequests.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="accepted">
            {t('accepted', language)}
            <Badge variant="secondary" className="ml-2">
              {acceptedClasses.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {/* Pending Requests Tab */}
        <TabsContent value="pending" className="space-y-4">
          {pendingRequests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">
                  {language === 'vi' ? 'Không có yêu cầu nào đang chờ' : 'No pending requests'}
                </p>
              </CardContent>
            </Card>
          ) : (
            pendingRequests.map(request => {
              const group = classes.find(g => g.groupId === request.groupId);
              return (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{request.groupName}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">
                          {language === 'vi' ? 'Từ:' : 'From:'} {request.studentName}
                        </p>
                        {request.topic && (
                          <Badge variant="outline" className="mt-2">{request.topic}</Badge>
                        )}
                      </div>
                      <Badge variant="secondary">
                        {t('pending', language)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {group && (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">{group.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>👥 {group.members.length} {language === 'vi' ? 'thành viên' : 'members'}</span>
                          <span>📅 {request.createdAt.toLocaleDateString()}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleAcceptRequest(request)}
                        className="flex-1"
                      >
                        <Check className="w-4 h-4 mr-2" />
                        {t('accept', language)}
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => handleRejectRequest(request)}
                        className="flex-1"
                      >
                        <X className="w-4 h-4 mr-2" />
                        {t('reject', language)}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        {/* Accepted Groups Tab */}
        <TabsContent value="accepted" className="space-y-4">
          {acceptedClasses.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">
                  {language === 'vi' ? 'Chưa có nhóm nào được chấp nhận' : 'No accepted groups yet'}
                </p>
              </CardContent>
            </Card>
          ) : (
            acceptedClasses.map(cls => {
              const schedules = getClassSchedules(cls.id);
              const documents = getClassDocuments(cls.id);
              return (
                <Card key={cls.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2">
                          {cls.name}
                          <Badge>{cls.topic}</Badge>
                        </CardTitle>
                        <p className="text-sm text-gray-600 mt-1">
                          {language === 'vi' ? 'Trưởng nhóm:' : 'Leader:'} {cls.leaderName}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">{cls.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>👥 {cls.members.length} {language === 'vi' ? 'thành viên' : 'members'}</span>
                      <span>📅 {schedules.length} {language === 'vi' ? 'buổi học' : 'sessions'}</span>
                    </div>

                    {schedules.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm">{language === 'vi' ? 'Lịch học gần nhất:' : 'Upcoming sessions:'}</h4>
                        {schedules.slice(0, 2).map(schedule => (
                          <div key={schedule.id} className="text-sm p-2 bg-gray-50 rounded">
                            <div className="flex items-center justify-between">
                              <span>{schedule.title}</span>
                              <Badge variant={schedule.isOnline ? 'default' : 'secondary'} className="text-xs">
                                {schedule.isOnline ? t('online', language) : t('offline', language)}
                              </Badge>
                            </div>
                            <p className="text-gray-500 text-xs mt-1">
                              {schedule.date} • {schedule.startTime} - {schedule.endTime}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {documents.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm">{language === 'vi' ? 'Tài liệu học tập:' : 'Study materials:'}</h4>
                        {documents.slice(0, 2).map(doc => (
                          <div key={doc.id} className="text-sm p-2 bg-gray-50 rounded">
                            <div className="flex items-center justify-between">
                              <span>{doc.name}</span>
                              <Badge variant="outline" className="text-xs">
                                {doc.type}
                              </Badge>
                            </div>
                            <p className="text-gray-500 text-xs mt-1">
                              {doc.uploadedAt.toLocaleDateString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button 
                        variant="outline"
                        onClick={() => handleViewClass(cls)}
                        className="flex-1"
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        {t('groupDetails', language)}
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="flex-1">
                            <Edit className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Cập nhật thông tin' : 'Update Info'}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleUploadDocument(cls, 'note')}>
                            <StickyNote className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Thêm ghi chú' : 'Add Note'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUploadDocument(cls, 'document')}>
                            <File className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Đính kèm tài liệu' : 'Attach Document'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="flex-1">
                            <Calendar className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Quản lý lịch học' : 'Manage Schedule'}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleManageSchedule(cls, 'create')}>
                            <Plus className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Tạo lịch học' : 'Create Schedule'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleManageSchedule(cls, 'remove')}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Xóa lịch học' : 'Remove Schedule'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleManageSchedule(cls, 'adjust')}>
                            <Clock className="w-4 h-4 mr-2" />
                            {language === 'vi' ? 'Điều chỉnh lịch học' : 'Adjust Schedule'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>

      {/* Group Details Modal */}
      <Dialog open={showClassModal} onOpenChange={setShowClassModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedClass?.name}</DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Quản lý thông tin và tài liệu nhóm' : 'Manage group information and documents'}
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="details">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">{t('groupDetails', language)}</TabsTrigger>
              <TabsTrigger value="schedule">{t('schedule', language)}</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4">
              <div>
                <Label>{t('description', language)}</Label>
                <Textarea
                  value={selectedClass?.description || ''}
                  onChange={(e) => setClasses(classes.map(c => 
                    c.id === selectedClass?.id ? { ...c, description: e.target.value } : c
                  ))}
                  rows={3}
                />
              </div>
              <div>
                <Label>{t('remarks', language)}</Label>
                <Textarea
                  placeholder={language === 'vi' ? 'Ghi chú thêm...' : 'Additional notes...'}
                  value={selectedClass?.notes || ''}
                  onChange={(e) => setClasses(classes.map(c => 
                    c.id === selectedClass?.id ? { ...c, notes: e.target.value } : c
                  ))}
                  rows={3}
                />
              </div>
              <div>
                <Label>{language === 'vi' ? 'Liên kết' : 'Links'}</Label>
                <Input
                  placeholder="https://"
                  value={selectedClass?.links || ''}
                  onChange={(e) => setClasses(classes.map(c => 
                    c.id === selectedClass?.id ? { ...c, links: e.target.value } : c
                  ))}
                />
              </div>
              <Button onClick={() => setShowClassModal(false)} className="w-full">
                {t('save', language)}
              </Button>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-3">
              {selectedClass && getClassSchedules(selectedClass.id).map(schedule => (
                <div key={schedule.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm">{schedule.title}</h4>
                    <Badge variant={schedule.isOnline ? 'default' : 'secondary'}>
                      {schedule.isOnline ? t('online', language) : t('offline', language)}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600">
                    {schedule.date} • {schedule.startTime} - {schedule.endTime}
                  </p>
                  {schedule.isOnline && schedule.meetingLink && (
                    <p className="text-xs text-blue-600 mt-1">🔗 {schedule.meetingLink}</p>
                  )}
                  {!schedule.isOnline && schedule.room && (
                    <p className="text-xs text-gray-600 mt-1">📍 {schedule.room}</p>
                  )}
                </div>
              ))}
              {selectedClass && getClassSchedules(selectedClass.id).length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  {language === 'vi' ? 'Chưa có lịch học' : 'No schedules yet'}
                </p>
              )}
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowClassModal(false)}>
              {t('close', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Document/Note Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {uploadType === 'note' 
                ? (language === 'vi' ? 'Thêm ghi chú' : 'Add Note')
                : (language === 'vi' ? 'Đính kèm tài liệu' : 'Attach Document')}
            </DialogTitle>
            <DialogDescription>
              {selectedClass?.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>{language === 'vi' ? 'Tiêu đề' : 'Title'}</Label>
              <Input
                value={uploadData.name}
                onChange={(e) => setUploadData({ ...uploadData, name: e.target.value })}
                placeholder={language === 'vi' ? 'Nhập tiêu đề...' : 'Enter title...'}
              />
            </div>
            <div>
              <Label>{t('content', language)}</Label>
              <Textarea
                value={uploadData.content}
                onChange={(e) => setUploadData({ ...uploadData, content: e.target.value })}
                rows={5}
                placeholder={language === 'vi' ? 'Nhập nội dung...' : 'Enter content...'}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadModal(false)}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleConfirmUpload}>
              {t('save', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Management Modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {scheduleAction === 'create' && (language === 'vi' ? 'Tạo lịch học' : 'Create Schedule')}
              {scheduleAction === 'remove' && (language === 'vi' ? 'Xóa lịch học' : 'Remove Schedule')}
              {scheduleAction === 'adjust' && (language === 'vi' ? 'Điều chỉnh lịch học' : 'Adjust Schedule')}
            </DialogTitle>
            <DialogDescription>
              {selectedClass?.name}
            </DialogDescription>
          </DialogHeader>

          {scheduleAction === 'remove' ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                {language === 'vi' 
                  ? 'Chọn lịch học cần xóa:' 
                  : 'Select schedule to remove:'}
              </p>
              {selectedClass && getClassSchedules(selectedClass.id).map(schedule => (
                <div key={schedule.id} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm">{schedule.title}</h4>
                    <p className="text-xs text-gray-600">
                      {schedule.date} • {schedule.startTime} - {schedule.endTime}
                    </p>
                  </div>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {selectedClass && getClassSchedules(selectedClass.id).length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  {language === 'vi' ? 'Chưa có lịch học' : 'No schedules yet'}
                </p>
              )}
            </div>
          ) : scheduleAction === 'adjust' ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                {language === 'vi' 
                  ? 'Chọn lịch học cần điều chỉnh:' 
                  : 'Select schedule to adjust:'}
              </p>
              {selectedClass && getClassSchedules(selectedClass.id).map(schedule => (
                <div key={schedule.id} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm">{schedule.title}</h4>
                    <p className="text-xs text-gray-600">
                      {schedule.date} • {schedule.startTime} - {schedule.endTime}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    {language === 'vi' ? 'Chỉnh sửa' : 'Edit'}
                  </Button>
                </div>
              ))}
              {selectedClass && getClassSchedules(selectedClass.id).length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  {language === 'vi' ? 'Chưa có lịch học' : 'No schedules yet'}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>{language === 'vi' ? 'Tiêu đề' : 'Title'}</Label>
                <Input
                  value={scheduleData.title}
                  onChange={(e) => setScheduleData({ ...scheduleData, title: e.target.value })}
                  placeholder={language === 'vi' ? 'Buổi học 1' : 'Session 1'}
                />
              </div>
              <div>
                <Label>{language === 'vi' ? 'Ngày' : 'Date'}</Label>
                <Input
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>{language === 'vi' ? 'Hình thức' : 'Format'}</Label>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">{t('offline', language)}</span>
                  <Switch
                    checked={scheduleData.isOnline}
                    onCheckedChange={(checked) => setScheduleData({ ...scheduleData, isOnline: checked })}
                  />
                  <span className="text-sm text-gray-600">{t('online', language)}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{language === 'vi' ? 'Giờ bắt đầu' : 'Start Time'}</Label>
                  <Input
                    type="time"
                    value={scheduleData.startTime}
                    onChange={(e) => setScheduleData({ ...scheduleData, startTime: e.target.value })}
                  />
                </div>
                <div>
                  <Label>{language === 'vi' ? 'Giờ kết thúc' : 'End Time'}</Label>
                  <Input
                    type="time"
                    value={scheduleData.endTime}
                    onChange={(e) => setScheduleData({ ...scheduleData, endTime: e.target.value })}
                  />
                </div>
              </div>
              {scheduleData.isOnline ? (
                <div>
                  <Label>{language === 'vi' ? 'Link họp' : 'Meeting Link'}</Label>
                  <Input
                    value={scheduleData.meetingLink}
                    onChange={(e) => setScheduleData({ ...scheduleData, meetingLink: e.target.value })}
                    placeholder="https://meet.google.com/..."
                  />
                </div>
              ) : (
                <div>
                  <Label>{language === 'vi' ? 'Phòng học' : 'Room'}</Label>
                  <Input
                    value={scheduleData.room}
                    onChange={(e) => setScheduleData({ ...scheduleData, room: e.target.value })}
                    placeholder={language === 'vi' ? 'H1-101' : 'Room H1-101'}
                  />
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleModal(false)}>
              {t('cancel', language)}
            </Button>
            {scheduleAction === 'create' && (
              <Button onClick={handleConfirmSchedule}>
                {t('create', language)}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};