// Core types for the HCMUT Tutor/Mentor application

export type Language = 'vi' | 'en';

export type UserRole = 'student' | 'tutor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  studentId?: string; // MSSV
  gender?: string;
  skills?: string[];
  goals?: string[];
  subjects?: string[];
  expertise?: string[];
  rating?: number;
  availability?: string[];
  location?: string;
  isOnline?: boolean;
  bio?: string;
}

export interface Group {
  id: string;
  name: string;
  topic: string;
  description: string;
  leaderId: string;
  leaderName: string;
  members: string[];
  createdAt: Date;
  status?: 'active' | 'pending';
}

// Class is a group that has been accepted by a tutor
export interface Class {
  id: string;
  groupId: string;
  name: string;
  topic: string;
  description: string;
  leaderId: string;
  leaderName: string;
  members: string[];
  tutorId: string;
  tutorName: string;
  createdAt: Date;
  acceptedAt: Date;
  status: 'active' | 'completed';
}

export interface TutorRequest {
  id: string;
  groupId: string;
  groupName: string;
  tutorId: string;
  studentId: string;
  studentName: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
  topic?: string;
}

export interface Schedule {
  id: string;
  groupId: string;
  title: string;
  isOnline: boolean;
  startTime: string;
  endTime: string;
  date: string;
  room?: string;
  meetingLink?: string;
  repeat?: 'none' | 'weekly' | 'biweekly';
  createdBy: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
  classId?: string; // Changed from groupId to classId
  access: 'public' | 'class'; // Changed from 'group' to 'class'
  size?: string;
  isNote?: boolean; // To differentiate between documents and notes
}

export interface Feedback {
  id: string;
  studentId: string;
  studentName: string;
  tutorId: string;
  groupId: string;
  groupName: string;
  sessionQuality: number;
  tutorQuality: number;
  comments: string;
  createdAt: Date;
}

export interface ProgressEntry {
  id: string;
  groupId: string;
  tutorId: string;
  date: Date;
  summary: string;
  remarks: string;
  attendance: string[];
  understandingLevel: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'schedule' | 'request' | 'group' | 'feedback';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  link?: string;
}