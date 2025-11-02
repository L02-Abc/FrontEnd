import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Users, FileText, BookOpen, Calendar, Eye } from 'lucide-react';
import { mockClasses, mockDocuments, mockTutors, mockSchedules } from '../../lib/mockData';
import { Class, Document as DocType } from '../../types';

export const StudentClasses = () => {
  const { language, currentUser } = useApp();
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [showClassModal, setShowClassModal] = useState(false);

  // Get classes where current user is a member
  const userClasses = mockClasses.filter(c => c.members.includes(currentUser?.id || ''));

  const handleViewClass = (cls: Class) => {
    setSelectedClass(cls);
    setShowClassModal(true);
  };

  const getClassDocuments = (classId: string): DocType[] => {
    return mockDocuments.filter(d => d.classId === classId);
  };

  const getClassSchedules = (classId: string) => {
    return mockSchedules.filter(s => s.groupId === classId);
  };

  const getTutor = (tutorId: string) => {
    return mockTutors.find(t => t.id === tutorId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{language === 'vi' ? 'Lớp học của tôi' : 'My Classes'}</h1>
        <p className="text-gray-600">
          {language === 'vi' 
            ? 'Xem tài liệu và ghi chú từ gia sư' 
            : 'View documents and notes from tutors'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {userClasses.length === 0 ? (
          <div className="col-span-3 text-center py-12">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">
              {language === 'vi' ? 'Chưa có lớp học nào' : 'No classes yet'}
            </p>
            <p className="text-sm text-gray-400 mt-2">
              {language === 'vi' 
                ? 'Các nhóm của bạn sẽ trở thành lớp học khi gia sư chấp nhận yêu cầu' 
                : 'Your groups will become classes when a tutor accepts the request'}
            </p>
          </div>
        ) : (
          userClasses.map(cls => {
            const tutor = getTutor(cls.tutorId);
            const documents = getClassDocuments(cls.id);
            const schedules = getClassSchedules(cls.id);

            return (
              <Card key={cls.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{cls.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{cls.topic}</Badge>
                    </div>
                    <Badge variant="default">
                      {language === 'vi' ? 'Đang học' : 'Active'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {tutor && (
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={tutor.avatar} />
                        <AvatarFallback>{tutor.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm">{tutor.name}</p>
                        <p className="text-xs text-gray-500">
                          {language === 'vi' ? 'Gia sư' : 'Tutor'}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{cls.members.length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>{documents.length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{schedules.length}</span>
                    </div>
                  </div>

                  <Button onClick={() => handleViewClass(cls)} className="w-full" variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    {language === 'vi' ? 'Xem lớp học' : 'View Class'}
                  </Button>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Class Details Modal */}
      <Dialog open={showClassModal} onOpenChange={setShowClassModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <div className="space-y-2">
              <DialogTitle className="text-2xl">{selectedClass?.name}</DialogTitle>
              <div className="flex items-center gap-2">
                <Badge>{selectedClass?.topic}</Badge>
                <Badge variant="outline">
                  {language === 'vi' ? `${selectedClass?.members.length} thành viên` : `${selectedClass?.members.length} members`}
                </Badge>
              </div>
            </div>
            <DialogDescription>{selectedClass?.description}</DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="documents">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="documents">
                <FileText className="w-4 h-4 mr-2" />
                {t('documents', language)}
              </TabsTrigger>
              <TabsTrigger value="schedule">
                <Calendar className="w-4 h-4 mr-2" />
                {t('schedule', language)}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="documents" className="space-y-3 max-h-96 overflow-y-auto">
              {selectedClass && getClassDocuments(selectedClass.id).length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">{t('noDocuments', language)}</p>
                </div>
              ) : (
                selectedClass && getClassDocuments(selectedClass.id).map(doc => (
                  <Card key={doc.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        {doc.isNote ? (
                          <div className="w-10 h-10 bg-yellow-100 rounded flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-yellow-600" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                        )}
                        <div className="flex-1">
                          <h4 className="text-sm">{doc.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {language === 'vi' ? 'Tải lên bởi:' : 'Uploaded by:'} {doc.uploadedBy === 'tutor-1' ? selectedClass.tutorName : 'Admin'}
                          </p>
                          <p className="text-xs text-gray-400">
                            {doc.uploadedAt.toLocaleDateString()} {doc.size && `• ${doc.size}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {doc.isNote ? (
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            {t('open', language)}
                          </Button>
                        ) : (
                          <>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              {t('open', language)}
                            </Button>
                            {doc.fileUrl && (
                              <Button size="sm">
                                {t('download', language)}
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="schedule" className="space-y-3">
              {selectedClass && getClassSchedules(selectedClass.id).length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">
                    {language === 'vi' ? 'Chưa có lịch học' : 'No schedules yet'}
                  </p>
                </div>
              ) : (
                selectedClass && getClassSchedules(selectedClass.id).map(schedule => (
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
                      <a 
                        href={schedule.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline mt-1 block"
                      >
                        🔗 {schedule.meetingLink}
                      </a>
                    )}
                    {!schedule.isOnline && schedule.room && (
                      <p className="text-xs text-gray-600 mt-1">📍 {schedule.room}</p>
                    )}
                  </div>
                ))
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
    </div>
  );
};
