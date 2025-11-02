import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Badge } from '../ui/badge';
import { Calendar, Plus, Edit2, Trash2, Video, MapPin } from 'lucide-react';
import { mockSchedules, mockGroups } from '../../lib/mockData';
import { Schedule } from '../../types';
import { toast } from 'sonner@2.0.3';

export const TutorSchedule = () => {
  const { language, currentUser } = useApp();
  const [schedules, setSchedules] = useState<Schedule[]>(mockSchedules);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);
  const [scheduleData, setScheduleData] = useState({
    groupId: '',
    title: '',
    isOnline: true,
    startTime: '',
    endTime: '',
    date: '',
    room: '',
    meetingLink: '',
    repeat: 'none' as 'none' | 'weekly' | 'biweekly',
  });

  const managedGroups = mockGroups.filter(g => g.tutorId === currentUser?.id);
  const tutorSchedules = schedules.filter(s => 
    managedGroups.some(g => g.id === s.groupId)
  );

  const resetForm = () => {
    setScheduleData({
      groupId: '',
      title: '',
      isOnline: true,
      startTime: '',
      endTime: '',
      date: '',
      room: '',
      meetingLink: '',
      repeat: 'none',
    });
  };

  const handleCreateSchedule = () => {
    if (!scheduleData.groupId || !scheduleData.title || !scheduleData.startTime || !scheduleData.endTime || !scheduleData.date) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all required fields'
      });
      return;
    }

    // Check for conflicts
    const hasConflict = tutorSchedules.some(s => 
      s.date === scheduleData.date &&
      ((scheduleData.startTime >= s.startTime && scheduleData.startTime < s.endTime) ||
       (scheduleData.endTime > s.startTime && scheduleData.endTime <= s.endTime))
    );

    if (hasConflict) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Lịch học bị trùng thời gian' : 'Schedule conflict detected'
      });
      return;
    }

    const newSchedule: Schedule = {
      id: `sch-${Date.now()}`,
      ...scheduleData,
      createdBy: currentUser?.id || '',
    };

    setSchedules([...schedules, newSchedule]);
    setShowCreateModal(false);
    resetForm();
    toast.success(t('scheduleCreated', language));
  };

  const handleEditSchedule = () => {
    if (!selectedSchedule) return;

    const updatedSchedules = schedules.map(s => 
      s.id === selectedSchedule.id ? { ...s, ...scheduleData } : s
    );

    setSchedules(updatedSchedules);
    setShowEditModal(false);
    setSelectedSchedule(null);
    resetForm();
    toast.success(t('scheduleUpdated', language));
  };

  const handleDeleteSchedule = () => {
    if (!selectedSchedule) return;

    setSchedules(schedules.filter(s => s.id !== selectedSchedule.id));
    setShowDeleteDialog(false);
    setSelectedSchedule(null);
    toast.success(t('scheduleDeleted', language));
  };

  const openEditModal = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setScheduleData({
      groupId: schedule.groupId,
      title: schedule.title,
      isOnline: schedule.isOnline,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      date: schedule.date,
      room: schedule.room || '',
      meetingLink: schedule.meetingLink || '',
      repeat: schedule.repeat || 'none',
    });
    setShowEditModal(true);
  };

  const openDeleteDialog = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setShowDeleteDialog(true);
  };

  const groupedSchedules = tutorSchedules.reduce((acc, schedule) => {
    if (!acc[schedule.date]) {
      acc[schedule.date] = [];
    }
    acc[schedule.date].push(schedule);
    return acc;
  }, {} as Record<string, Schedule[]>);

  const sortedDates = Object.keys(groupedSchedules).sort();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t('schedule', language)}</h1>
          <p className="text-gray-600">
            {language === 'vi' ? 'Quản lý lịch học của các nhóm' : 'Manage your group schedules'}
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          {t('createSchedule', language)}
        </Button>
      </div>

      {/* Schedule List */}
      <div className="space-y-6">
        {sortedDates.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">
                {language === 'vi' ? 'Chưa có lịch học nào' : 'No schedules yet'}
              </p>
            </CardContent>
          </Card>
        ) : (
          sortedDates.map(date => (
            <div key={date}>
              <h3 className="mb-3">
                {new Date(date).toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </h3>
              <div className="space-y-3">
                {groupedSchedules[date].map(schedule => {
                  const group = managedGroups.find(g => g.id === schedule.groupId);
                  return (
                    <Card key={schedule.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4>{schedule.title}</h4>
                              <Badge variant={schedule.isOnline ? 'default' : 'secondary'}>
                                {schedule.isOnline ? t('online', language) : t('offline', language)}
                              </Badge>
                              {schedule.repeat !== 'none' && (
                                <Badge variant="outline">{t(schedule.repeat, language)}</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{group?.name}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>⏰ {schedule.startTime} - {schedule.endTime}</span>
                              {schedule.isOnline && schedule.meetingLink && (
                                <span className="flex items-center gap-1">
                                  <Video className="w-4 h-4" />
                                  <a href={schedule.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                    {language === 'vi' ? 'Tham gia' : 'Join'}
                                  </a>
                                </span>
                              )}
                              {!schedule.isOnline && schedule.room && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {schedule.room}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditModal(schedule)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openDeleteDialog(schedule)}
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create Schedule Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('createSchedule', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Tạo lịch học mới cho nhóm' : 'Create a new schedule for your group'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{language === 'vi' ? 'Nhóm' : 'Group'} *</Label>
              <Select value={scheduleData.groupId} onValueChange={(v) => setScheduleData({ ...scheduleData, groupId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'vi' ? 'Chọn nhóm...' : 'Select group...'} />
                </SelectTrigger>
                <SelectContent>
                  {managedGroups.map(group => (
                    <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>{t('title', language)} *</Label>
              <Input
                value={scheduleData.title}
                onChange={(e) => setScheduleData({ ...scheduleData, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>{t('date', language)} *</Label>
                <Input
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                />
              </div>
              <div>
                <Label>{t('repeat', language)}</Label>
                <Select value={scheduleData.repeat} onValueChange={(v: any) => setScheduleData({ ...scheduleData, repeat: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t('none', language)}</SelectItem>
                    <SelectItem value="weekly">{t('weekly', language)}</SelectItem>
                    <SelectItem value="biweekly">{t('biweekly', language)}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>{t('startTime', language)} *</Label>
                <Input
                  type="time"
                  value={scheduleData.startTime}
                  onChange={(e) => setScheduleData({ ...scheduleData, startTime: e.target.value })}
                />
              </div>
              <div>
                <Label>{t('endTime', language)} *</Label>
                <Input
                  type="time"
                  value={scheduleData.endTime}
                  onChange={(e) => setScheduleData({ ...scheduleData, endTime: e.target.value })}
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Label>{language === 'vi' ? 'Hình thức:' : 'Mode:'}</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={scheduleData.isOnline ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setScheduleData({ ...scheduleData, isOnline: true })}
                >
                  {t('online', language)}
                </Button>
                <Button
                  type="button"
                  variant={!scheduleData.isOnline ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setScheduleData({ ...scheduleData, isOnline: false })}
                >
                  {t('offline', language)}
                </Button>
              </div>
            </div>
            {scheduleData.isOnline ? (
              <div>
                <Label>{t('meetingLink', language)}</Label>
                <Input
                  placeholder="https://meet.google.com/..."
                  value={scheduleData.meetingLink}
                  onChange={(e) => setScheduleData({ ...scheduleData, meetingLink: e.target.value })}
                />
              </div>
            ) : (
              <div>
                <Label>{t('room', language)}</Label>
                <Input
                  placeholder="H1-101"
                  value={scheduleData.room}
                  onChange={(e) => setScheduleData({ ...scheduleData, room: e.target.value })}
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowCreateModal(false); resetForm(); }}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleCreateSchedule}>
              {t('create', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Schedule Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('editSchedule', language)}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{t('title', language)} *</Label>
              <Input
                value={scheduleData.title}
                onChange={(e) => setScheduleData({ ...scheduleData, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>{t('date', language)} *</Label>
                <Input
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                />
              </div>
              <div>
                <Label>{t('repeat', language)}</Label>
                <Select value={scheduleData.repeat} onValueChange={(v: any) => setScheduleData({ ...scheduleData, repeat: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t('none', language)}</SelectItem>
                    <SelectItem value="weekly">{t('weekly', language)}</SelectItem>
                    <SelectItem value="biweekly">{t('biweekly', language)}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>{t('startTime', language)} *</Label>
                <Input
                  type="time"
                  value={scheduleData.startTime}
                  onChange={(e) => setScheduleData({ ...scheduleData, startTime: e.target.value })}
                />
              </div>
              <div>
                <Label>{t('endTime', language)} *</Label>
                <Input
                  type="time"
                  value={scheduleData.endTime}
                  onChange={(e) => setScheduleData({ ...scheduleData, endTime: e.target.value })}
                />
              </div>
            </div>
            {scheduleData.isOnline ? (
              <div>
                <Label>{t('meetingLink', language)}</Label>
                <Input
                  value={scheduleData.meetingLink}
                  onChange={(e) => setScheduleData({ ...scheduleData, meetingLink: e.target.value })}
                />
              </div>
            ) : (
              <div>
                <Label>{t('room', language)}</Label>
                <Input
                  value={scheduleData.room}
                  onChange={(e) => setScheduleData({ ...scheduleData, room: e.target.value })}
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditModal(false); setSelectedSchedule(null); resetForm(); }}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleEditSchedule}>
              {t('save', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteSchedule', language)}</AlertDialogTitle>
            <AlertDialogDescription>
              {language === 'vi' 
                ? `Bạn có chắc chắn muốn xóa lịch học "${selectedSchedule?.title}"? Sinh viên sẽ được thông báo về việc này.` 
                : `Are you sure you want to delete "${selectedSchedule?.title}"? Students will be notified.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel', language)}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteSchedule} className="bg-red-600">
              {t('delete', language)}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
