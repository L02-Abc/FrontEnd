import { User, Group, Class, TutorRequest, Schedule, Document, Feedback, ProgressEntry, Notification } from '../types';

// Mock Users
export const mockStudents: User[] = [
  {
    id: 'student-1',
    name: 'Nguyễn Văn An',
    email: 'an.nguyen@hcmut.edu.vn',
    role: 'student',
    studentId: '2012345',
    gender: 'Nam',
    skills: ['Python', 'Java'],
    goals: ['Machine Learning', 'Data Science'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1'
  },
  {
    id: 'student-2',
    name: 'Trần Thị Bình',
    email: 'binh.tran@hcmut.edu.vn',
    role: 'student',
    studentId: '2012346',
    gender: 'Nữ',
    skills: ['C++', 'Algorithms'],
    goals: ['Competitive Programming'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student2'
  }
];

export const mockTutors: User[] = [
  {
    id: 'tutor-1',
    name: 'Dr. Phạm Minh Tuấn',
    email: 'tuan.pham@hcmut.edu.vn',
    role: 'tutor',
    subjects: ['Machine Learning', 'Data Science', 'Python'],
    expertise: ['Deep Learning', 'Computer Vision'],
    rating: 4.8,
    availability: ['Mon 14:00-16:00', 'Wed 14:00-16:00', 'Fri 14:00-16:00'],
    location: 'HCMUT - CS Building',
    isOnline: true,
    bio: 'PhD in Computer Science with 10 years of teaching experience',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tutor1'
  },
  {
    id: 'tutor-2',
    name: 'Lê Thị Hương',
    email: 'huong.le@hcmut.edu.vn',
    role: 'tutor',
    subjects: ['Algorithms', 'Data Structures', 'C++'],
    expertise: ['Competitive Programming', 'Problem Solving'],
    rating: 4.9,
    availability: ['Tue 15:00-17:00', 'Thu 15:00-17:00'],
    location: 'HCMUT - Main Campus',
    isOnline: false,
    bio: 'ACM ICPC Coach, Software Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tutor2'
  },
  {
    id: 'tutor-3',
    name: 'Hoàng Văn Dũng',
    email: 'dung.hoang@hcmut.edu.vn',
    role: 'tutor',
    subjects: ['Web Development', 'JavaScript', 'React'],
    expertise: ['Frontend Development', 'UI/UX'],
    rating: 4.7,
    availability: ['Mon 16:00-18:00', 'Fri 16:00-18:00'],
    location: 'Online',
    isOnline: true,
    bio: 'Full-stack developer with focus on modern web technologies',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tutor3'
  }
];

export const mockGroups: Group[] = [
  {
    id: 'group-1',
    name: 'ML Study Group',
    topic: 'Machine Learning',
    description: 'Weekly study sessions on ML fundamentals and applications',
    leaderId: 'student-1',
    leaderName: 'Nguyễn Văn An',
    members: ['student-1', 'student-2'],
    createdAt: new Date('2025-09-01'),
    status: 'active'
  },
  {
    id: 'group-2',
    name: 'Algorithm Practice',
    topic: 'Algorithms',
    description: 'Preparing for programming contests',
    leaderId: 'student-2',
    leaderName: 'Trần Thị Bình',
    members: ['student-2'],
    createdAt: new Date('2025-09-15'),
    status: 'active'
  },
  {
    id: 'group-3',
    name: 'Web Dev Basics',
    topic: 'Web Development',
    description: 'Learning modern web development with React and Node.js',
    leaderId: 'student-1',
    leaderName: 'Nguyễn Văn An',
    members: ['student-1'],
    createdAt: new Date('2025-10-01'),
    status: 'pending'
  }
];

// Classes are groups that have been accepted by tutors
export const mockClasses: Class[] = [
  {
    id: 'class-1',
    groupId: 'group-1',
    name: 'ML Study Group',
    topic: 'Machine Learning',
    description: 'Weekly study sessions on ML fundamentals and applications',
    leaderId: 'student-1',
    leaderName: 'Nguyễn Văn An',
    members: ['student-1', 'student-2'],
    tutorId: 'tutor-1',
    tutorName: 'Dr. Phạm Minh Tuấn',
    createdAt: new Date('2025-09-01'),
    acceptedAt: new Date('2025-09-02'),
    status: 'active'
  }
];

export const mockRequests: TutorRequest[] = [
  {
    id: 'req-1',
    groupId: 'group-3',
    groupName: 'Web Dev Basics',
    tutorId: 'tutor-3',
    studentId: 'student-1',
    studentName: 'Nguyễn Văn An',
    status: 'pending',
    createdAt: new Date('2025-10-15'),
    topic: 'Web Development'
  }
];

export const mockSchedules: Schedule[] = [
  {
    id: 'sch-1',
    groupId: 'group-1',
    title: 'ML Fundamentals - Neural Networks',
    isOnline: true,
    startTime: '14:00',
    endTime: '16:00',
    date: '2025-10-21',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    repeat: 'weekly',
    createdBy: 'tutor-1'
  },
  {
    id: 'sch-2',
    groupId: 'group-1',
    title: 'Practice Session - TensorFlow',
    isOnline: false,
    startTime: '14:00',
    endTime: '16:00',
    date: '2025-10-23',
    room: 'H1-101',
    repeat: 'none',
    createdBy: 'tutor-1'
  }
];

export const mockDocuments: Document[] = [
  {
    id: 'doc-1',
    name: 'Introduction to Machine Learning.pdf',
    type: 'PDF',
    fileUrl: 'https://example.com/ml-intro.pdf',
    uploadedBy: 'tutor-1',
    uploadedAt: new Date('2025-09-10'),
    classId: 'class-1',
    access: 'class',
    size: '2.3 MB',
    isNote: false
  },
  {
    id: 'doc-2',
    name: 'Neural Networks Lecture Notes',
    type: 'Note',
    fileUrl: '',
    uploadedBy: 'tutor-1',
    uploadedAt: new Date('2025-10-01'),
    classId: 'class-1',
    access: 'class',
    isNote: true
  },
  {
    id: 'doc-3',
    name: 'HCMUT Course Catalog 2025.pdf',
    type: 'PDF',
    fileUrl: 'https://example.com/catalog.pdf',
    uploadedBy: 'admin',
    uploadedAt: new Date('2025-08-15'),
    access: 'public',
    size: '5.2 MB',
    isNote: false
  }
];

export const mockFeedback: Feedback[] = [
  {
    id: 'fb-1',
    studentId: 'student-1',
    studentName: 'Nguyễn Văn An',
    tutorId: 'tutor-1',
    groupId: 'group-1',
    groupName: 'ML Study Group',
    sessionQuality: 5,
    tutorQuality: 5,
    comments: 'Excellent session! Very clear explanations.',
    createdAt: new Date('2025-10-14')
  },
  {
    id: 'fb-2',
    studentId: 'student-2',
    studentName: 'Trần Thị Bình',
    tutorId: 'tutor-1',
    groupId: 'group-1',
    groupName: 'ML Study Group',
    sessionQuality: 4,
    tutorQuality: 5,
    comments: 'Good pace, would like more practice exercises.',
    createdAt: new Date('2025-10-14')
  }
];

export const mockProgress: ProgressEntry[] = [
  {
    id: 'prog-1',
    groupId: 'group-1',
    tutorId: 'tutor-1',
    date: new Date('2025-10-14'),
    summary: 'Covered neural network basics and backpropagation',
    remarks: 'Students are grasping concepts well',
    attendance: ['student-1', 'student-2'],
    understandingLevel: 4
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'student-1',
    type: 'schedule',
    title: 'New Schedule Created',
    message: 'ML Fundamentals session scheduled for Oct 21',
    read: false,
    createdAt: new Date('2025-10-18T10:00:00'),
    link: '/student/schedule'
  },
  {
    id: 'notif-2',
    userId: 'tutor-3',
    type: 'request',
    title: 'New Tutor Request',
    message: 'Nguyễn Văn An requested tutoring for Web Dev Basics',
    read: false,
    createdAt: new Date('2025-10-15T14:30:00'),
    link: '/tutor/manage-class'
  }
];