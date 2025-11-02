import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { TrendingUp, Plus } from 'lucide-react';
import { mockGroups, mockProgress, mockStudents } from '../../lib/mockData';
import { ProgressEntry } from '../../types';
import { toast } from 'sonner@2.0.3';

export const TutorProgress = () => {
  const { language, currentUser } = useApp();
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>(mockProgress);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('all');
  const [progressData, setProgressData] = useState({
    date: new Date().toISOString().split('T')[0],
    summary: '',
    remarks: '',
    attendance: [] as string[],
    understandingLevel: 3,
  });

  const managedGroups = mockGroups.filter(g => g.tutorId === currentUser?.id);
  const filteredProgress = selectedGroupFilter === 'all'
    ? progressEntries
    : progressEntries.filter(p => p.groupId === selectedGroupFilter);

  const handleAddProgress = () => {
    if (!selectedGroupFilter || !progressData.summary) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in required fields'
      });
      return;
    }

    const newEntry: ProgressEntry = {
      id: `prog-${Date.now()}`,
      groupId: selectedGroupFilter,
      tutorId: currentUser?.id || '',
      date: new Date(progressData.date),
      summary: progressData.summary,
      remarks: progressData.remarks,
      attendance: progressData.attendance,
      understandingLevel: progressData.understandingLevel,
    };

    setProgressEntries([newEntry, ...progressEntries]);
    setShowAddModal(false);
    setProgressData({
      date: new Date().toISOString().split('T')[0],
      summary: '',
      remarks: '',
      attendance: [],
      understandingLevel: 3,
    });
    toast.success(t('progressRecorded', language));
  };

  const getGroupMembers = (groupId: string) => {
    const group = mockGroups.find(g => g.id === groupId);
    return group?.members || [];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t('recordProgress', language)}</h1>
          <p className="text-gray-600">
            {language === 'vi' ? 'Ghi lại tiến độ và hiểu biết của sinh viên' : 'Record student progress and understanding'}
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          {language === 'vi' ? 'Thêm ghi chú' : 'Add Entry'}
        </Button>
      </div>

      {/* Filter by Group */}
      <div className="flex items-center gap-3">
        <Label>{language === 'vi' ? 'Lọc theo nhóm:' : 'Filter by group:'}</Label>
        <Select value={selectedGroupFilter} onValueChange={setSelectedGroupFilter}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder={language === 'vi' ? 'Chọn nhóm' : 'Select group'} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === 'vi' ? 'Tất cả nhóm' : 'All groups'}</SelectItem>
            {managedGroups.map(group => (
              <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Progress Entries */}
      <div className="space-y-4">
        {filteredProgress.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">
                {language === 'vi' ? 'Chưa có ghi chú tiến độ nào' : 'No progress entries yet'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredProgress.map(entry => {
            const group = managedGroups.find(g => g.id === entry.groupId);
            return (
              <Card key={entry.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{group?.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">
                        {entry.date.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{t('understandingLevel', language)}:</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-3 h-3 rounded-full ${i < entry.understandingLevel ? 'bg-blue-600' : 'bg-gray-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className="text-sm mb-1">{t('progressSummary', language)}</h4>
                    <p className="text-gray-600">{entry.summary}</p>
                  </div>
                  
                  {entry.remarks && (
                    <div>
                      <h4 className="text-sm mb-1">{t('remarks', language)}</h4>
                      <p className="text-gray-600">{entry.remarks}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm mb-1">{t('attendance', language)}</h4>
                    <p className="text-gray-600">
                      {entry.attendance.length} / {group?.members.length || 0} {language === 'vi' ? 'sinh viên có mặt' : 'students present'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Add Progress Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('recordProgress', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Thêm ghi chú về tiến độ học tập' : 'Add a progress entry for your group'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{language === 'vi' ? 'Nhóm' : 'Group'} *</Label>
              <Select value={selectedGroupFilter} onValueChange={setSelectedGroupFilter}>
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
              <Label>{t('date', language)} *</Label>
              <Input
                type="date"
                value={progressData.date}
                onChange={(e) => setProgressData({ ...progressData, date: e.target.value })}
              />
            </div>

            <div>
              <Label>{t('progressSummary', language)} *</Label>
              <Textarea
                placeholder={language === 'vi' ? 'Tóm tắt nội dung đã học...' : 'Summary of topics covered...'}
                value={progressData.summary}
                onChange={(e) => setProgressData({ ...progressData, summary: e.target.value })}
                rows={3}
              />
            </div>

            <div>
              <Label>{t('remarks', language)}</Label>
              <Textarea
                placeholder={language === 'vi' ? 'Ghi chú thêm...' : 'Additional remarks...'}
                value={progressData.remarks}
                onChange={(e) => setProgressData({ ...progressData, remarks: e.target.value })}
                rows={2}
              />
            </div>

            <div>
              <Label>{t('understandingLevel', language)}: {progressData.understandingLevel}/5</Label>
              <Slider
                value={[progressData.understandingLevel]}
                onValueChange={(v) => setProgressData({ ...progressData, understandingLevel: v[0] })}
                min={1}
                max={5}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{language === 'vi' ? 'Thấp' : 'Low'}</span>
                <span>{language === 'vi' ? 'Cao' : 'High'}</span>
              </div>
            </div>

            {selectedGroupFilter && (
              <div>
                <Label>{t('attendance', language)}</Label>
                <div className="space-y-2 mt-2">
                  {getGroupMembers(selectedGroupFilter).map(memberId => {
                    const student = mockStudents.find(s => s.id === memberId);
                    return (
                      <div key={memberId} className="flex items-center space-x-2">
                        <Checkbox
                          id={memberId}
                          checked={progressData.attendance.includes(memberId)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setProgressData({
                                ...progressData,
                                attendance: [...progressData.attendance, memberId]
                              });
                            } else {
                              setProgressData({
                                ...progressData,
                                attendance: progressData.attendance.filter(id => id !== memberId)
                              });
                            }
                          }}
                        />
                        <label htmlFor={memberId} className="text-sm cursor-pointer">
                          {student?.name || memberId}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleAddProgress}>
              {t('save', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};