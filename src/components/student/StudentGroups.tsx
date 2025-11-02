import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Badge } from '../ui/badge';
import { Search, Plus, Users, User } from 'lucide-react';
import { mockGroups } from '../../lib/mockData';
import { Group } from '../../types';
import { toast } from 'sonner@2.0.3';

export const StudentGroups = () => {
  const { language, currentUser } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLeaveDialog, setShowLeaveDialog] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [newGroup, setNewGroup] = useState({
    name: '',
    topic: '',
    description: '',
  });

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isGroupMember = (group: Group) => {
    return group.members.includes(currentUser?.id || '');
  };

  const isGroupLeader = (group: Group) => {
    return group.leaderId === currentUser?.id;
  };

  const handleCreateGroup = () => {
    if (!newGroup.name || !newGroup.topic || !newGroup.description) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all fields'
      });
      return;
    }

    const group: Group = {
      id: `group-${Date.now()}`,
      name: newGroup.name,
      topic: newGroup.topic,
      description: newGroup.description,
      leaderId: currentUser?.id || '',
      leaderName: currentUser?.name || '',
      members: [currentUser?.id || ''],
      createdAt: new Date(),
      status: 'active',
    };

    setGroups([group, ...groups]);
    setShowCreateModal(false);
    setNewGroup({ name: '', topic: '', description: '' });
    toast.success(t('groupCreated', language));
  };

  const handleJoinGroup = (group: Group) => {
    const updatedGroups = groups.map(g => {
      if (g.id === group.id) {
        return { ...g, members: [...g.members, currentUser?.id || ''] };
      }
      return g;
    });
    setGroups(updatedGroups);
    toast.success(t('groupJoined', language));
  };

  const handleLeaveGroup = () => {
    if (!selectedGroup) return;

    const updatedGroups = groups.map(g => {
      if (g.id === selectedGroup.id) {
        const remainingMembers = g.members.filter(m => m !== currentUser?.id);
        
        // If last member, delete group
        if (remainingMembers.length === 0) {
          return null;
        }
        
        // If leader leaves, reassign leader
        let newLeaderId = g.leaderId;
        if (g.leaderId === currentUser?.id && remainingMembers.length > 0) {
          newLeaderId = remainingMembers[0];
        }
        
        return { ...g, members: remainingMembers, leaderId: newLeaderId };
      }
      return g;
    }).filter(Boolean) as Group[];

    setGroups(updatedGroups);
    setShowLeaveDialog(false);
    setSelectedGroup(null);
    toast.success(t('groupLeft', language));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t('searchGroup', language)}</h1>
          <p className="text-gray-600">
            {language === 'vi' 
              ? 'Tìm kiếm và tham gia nhóm học tập' 
              : 'Find and join study groups'}
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          {t('createGroup', language)}
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder={t('search', language)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Groups List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGroups.length === 0 ? (
          <div className="col-span-2 text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">{t('noGroups', language)}</p>
          </div>
        ) : (
          filteredGroups.map(group => (
            <Card key={group.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {group.name}
                      {isGroupLeader(group) && (
                        <Badge variant="secondary" className="text-xs">
                          {t('leader', language)}
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      <Badge variant="outline" className="mt-1">{group.topic}</Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">{group.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{group.leaderName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{group.members.length} {language === 'vi' ? 'thành viên' : 'members'}</span>
                  </div>
                </div>

                {group.tutorName && (
                  <div className="text-sm">
                    <span className="text-gray-500">{t('tutor', language)}: </span>
                    <span className="text-gray-700">{group.tutorName}</span>
                  </div>
                )}

                <div className="flex gap-2">
                  {isGroupMember(group) ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedGroup(group);
                        setShowLeaveDialog(true);
                      }}
                      className="flex-1"
                    >
                      {t('leaveGroup', language)}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleJoinGroup(group)}
                      className="flex-1"
                    >
                      {t('joinGroup', language)}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Create Group Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('createGroup', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? 'Tạo nhóm học tập mới' 
                : 'Create a new study group'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{t('groupName', language)} *</Label>
              <Input
                placeholder={language === 'vi' ? 'Tên nhóm' : 'Group name'}
                value={newGroup.name}
                onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
              />
            </div>
            <div>
              <Label>{t('topic', language)} *</Label>
              <Input
                placeholder={language === 'vi' ? 'Chủ đề' : 'Topic'}
                value={newGroup.topic}
                onChange={(e) => setNewGroup({ ...newGroup, topic: e.target.value })}
              />
            </div>
            <div>
              <Label>{t('description', language)} *</Label>
              <Textarea
                placeholder={language === 'vi' ? 'Mô tả nhóm' : 'Group description'}
                value={newGroup.description}
                onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleCreateGroup}>
              {t('create', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Leave Group Dialog */}
      <AlertDialog open={showLeaveDialog} onOpenChange={setShowLeaveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('leaveGroup', language)}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {language === 'vi'
                ? `Bạn có chắc chắn muốn rời nhóm "${selectedGroup?.name}"? ${
                    selectedGroup && isGroupLeader(selectedGroup) ? 'Quyền trưởng nhóm sẽ được chuyển giao cho thành viên khác.' : ''
                  }`
                : `Are you sure you want to leave "${selectedGroup?.name}"? ${
                    selectedGroup && isGroupLeader(selectedGroup) ? 'Leadership will be transferred to another member.' : ''
                  }`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel', language)}</AlertDialogCancel>
            <AlertDialogAction onClick={handleLeaveGroup}>
              {t('confirm', language)}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};