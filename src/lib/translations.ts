import { Language } from '../types';

export const translations = {
  // Common
  appName: { vi: 'Chương trình Gia sư HCMUT', en: 'HCMUT Tutor Program' },
  loading: { vi: 'Đang tải...', en: 'Loading...' },
  error: { vi: 'Lỗi', en: 'Error' },
  success: { vi: 'Thành công', en: 'Success' },
  cancel: { vi: 'Hủy', en: 'Cancel' },
  confirm: { vi: 'Xác nhận', en: 'Confirm' },
  save: { vi: 'Lưu', en: 'Save' },
  edit: { vi: 'Chỉnh sửa', en: 'Edit' },
  delete: { vi: 'Xóa', en: 'Delete' },
  create: { vi: 'Tạo', en: 'Create' },
  search: { vi: 'Tìm kiếm', en: 'Search' },
  filter: { vi: 'Lọc', en: 'Filter' },
  close: { vi: 'Đóng', en: 'Close' },
  
  // Auth
  login: { vi: 'Đăng nhập', en: 'Login' },
  logout: { vi: 'Đăng xuất', en: 'Logout' },
  loginWithSSO: { vi: 'Đăng nhập qua HCMUT SSO', en: 'Login with HCMUT SSO' },
  authorizing: { vi: 'Đang xác thực...', en: 'Authorizing...' },
  
  // Roles
  student: { vi: 'Sinh viên', en: 'Student' },
  tutor: { vi: 'Gia sư', en: 'Tutor' },
  
  // Navigation - Student
  dashboard: { vi: 'Trang chủ', en: 'Dashboard' },
  groups: { vi: 'Nhóm học', en: 'Groups' },
  tutors: { vi: 'Gia sư', en: 'Tutors' },
  documents: { vi: 'Tài liệu', en: 'Documents' },
  feedback: { vi: 'Phản hồi', en: 'Feedback' },
  
  // Navigation - Tutor
  manageClass: { vi: 'Quản lý lớp', en: 'Manage Class' },
  schedule: { vi: 'Lịch học', en: 'Schedule' },
  progress: { vi: 'Tiến độ', en: 'Progress' },
  feedbackHistory: { vi: 'Lịch sử phản hồi', en: 'Feedback History' },
  settings: { vi: 'Cài đặt', en: 'Settings' },
  
  // Profile
  profile: { vi: 'Hồ sơ', en: 'Profile' },
  notifications: { vi: 'Thông báo', en: 'Notifications' },
  viewFeedback: { vi: 'Xem phản hồi', en: 'View Feedback' },
  
  // Student Dashboard
  joinProgram: { vi: 'Tham gia chương trình', en: 'Join Program' },
  myGroups: { vi: 'Nhóm của tôi', en: 'My Groups' },
  findTutors: { vi: 'Tìm gia sư', en: 'Find Tutors' },
  recentNotifications: { vi: 'Thông báo gần đây', en: 'Recent Notifications' },
  
  // Sign up
  signUpForProgram: { vi: 'Đăng ký chương trình', en: 'Sign Up for Program' },
  name: { vi: 'Họ tên', en: 'Name' },
  gender: { vi: 'Giới tính', en: 'Gender' },
  studentId: { vi: 'MSSV', en: 'Student ID' },
  skills: { vi: 'Kỹ năng', en: 'Skills' },
  aspirations: { vi: 'Nguyện vọng', en: 'Aspirations' },
  goals: { vi: 'Mục tiêu', en: 'Goals' },
  
  // Groups
  searchGroup: { vi: 'Tìm nhóm', en: 'Search Group' },
  createGroup: { vi: 'Tạo nhóm', en: 'Create Group' },
  joinGroup: { vi: 'Tham gia', en: 'Join' },
  leaveGroup: { vi: 'Rời nhóm', en: 'Leave' },
  groupName: { vi: 'Tên nhóm', en: 'Group Name' },
  topic: { vi: 'Chủ đề', en: 'Topic' },
  description: { vi: 'Mô tả', en: 'Description' },
  leader: { vi: 'Trưởng nhóm', en: 'Leader' },
  members: { vi: 'Thành viên', en: 'Members' },
  
  // Tutors
  searchTutor: { vi: 'Tìm gia sư', en: 'Search Tutor' },
  requestTutor: { vi: 'Yêu cầu gia sư', en: 'Request Tutor' },
  recommendedTutor: { vi: 'Gia sư đề xuất', en: 'Recommended Tutor' },
  viewDetails: { vi: 'Xem chi tiết', en: 'View Details' },
  subject: { vi: 'Môn học', en: 'Subject' },
  rating: { vi: 'Đánh giá', en: 'Rating' },
  price: { vi: 'Giá', en: 'Price' },
  online: { vi: 'Trực tuyến', en: 'Online' },
  offline: { vi: 'Trực tiếp', en: 'Offline' },
  availability: { vi: 'Thời gian rảnh', en: 'Availability' },
  location: { vi: 'Địa điểm', en: 'Location' },
  tags: { vi: 'Thẻ', en: 'Tags' },
  expertise: { vi: 'Chuyên môn', en: 'Expertise' },
  reviews: { vi: 'Đánh giá', en: 'Reviews' },
  overview: { vi: 'Tổng quan', en: 'Overview' },
  
  // Documents
  fileName: { vi: 'Tên tài liệu', en: 'File Name' },
  fileType: { vi: 'Loại', en: 'Type' },
  updatedAt: { vi: 'Cập nhật', en: 'Updated' },
  access: { vi: 'Quyền truy cập', en: 'Access' },
  open: { vi: 'Mở', en: 'Open' },
  download: { vi: 'Tải xuống', en: 'Download' },
  upload: { vi: 'Tải lên', en: 'Upload' },
  attachDocument: { vi: 'Đính kèm tài liệu', en: 'Attach Document' },
  uploadDocument: { vi: 'Tải tài liệu lên', en: 'Upload Document' },
  document: { vi: 'Tài liệu', en: 'Document' },
  note: { vi: 'Ghi chú', en: 'Note' },
  content: { vi: 'Nội dung', en: 'Content' },
  
  // Feedback
  sendFeedback: { vi: 'Gửi phản hồi', en: 'Send Feedback' },
  sessionQuality: { vi: 'Chất lượng buổi học', en: 'Session Quality' },
  tutorQuality: { vi: 'Chất lượng gia sư', en: 'Tutor Quality' },
  comments: { vi: 'Nhận xét', en: 'Comments' },
  send: { vi: 'Gửi', en: 'Send' },
  
  // Tutor Dashboard
  pendingRequests: { vi: 'Yêu cầu chờ', en: 'Pending Requests' },
  managedGroups: { vi: 'Nhóm quản lý', en: 'Managed Groups' },
  todaySchedule: { vi: 'Lịch hôm nay', en: "Today's Schedule" },
  recentFeedback: { vi: 'Phản hồi gần đây', en: 'Recent Feedback' },
  
  // Manage Class
  pending: { vi: 'Chờ duyệt', en: 'Pending' },
  accepted: { vi: 'Đã chấp nhận', en: 'Accepted' },
  accept: { vi: 'Chấp nhận', en: 'Accept' },
  reject: { vi: 'Từ chối', en: 'Reject' },
  groupDetails: { vi: 'Chi tiết nhóm', en: 'Group Details' },
  
  // Schedule
  createSchedule: { vi: 'Tạo lịch học', en: 'Create Schedule' },
  editSchedule: { vi: 'Sửa lịch học', en: 'Edit Schedule' },
  deleteSchedule: { vi: 'Xóa lịch học', en: 'Delete Schedule' },
  title: { vi: 'Tiêu đề', en: 'Title' },
  startTime: { vi: 'Giờ bắt đầu', en: 'Start Time' },
  endTime: { vi: 'Giờ kết thúc', en: 'End Time' },
  date: { vi: 'Ngày', en: 'Date' },
  room: { vi: 'Phòng', en: 'Room' },
  meetingLink: { vi: 'Liên kết họp', en: 'Meeting Link' },
  repeat: { vi: 'Lặp lại', en: 'Repeat' },
  none: { vi: 'Không', en: 'None' },
  weekly: { vi: 'Hàng tuần', en: 'Weekly' },
  biweekly: { vi: 'Hai tuần/lần', en: 'Biweekly' },
  
  // Progress
  recordProgress: { vi: 'Ghi tiến độ', en: 'Record Progress' },
  progressSummary: { vi: 'Tóm tắt tiến độ', en: 'Progress Summary' },
  remarks: { vi: 'Ghi chú', en: 'Remarks' },
  attendance: { vi: 'Điểm danh', en: 'Attendance' },
  understandingLevel: { vi: 'Mức độ hiểu', en: 'Understanding Level' },
  
  // Messages
  noResults: { vi: 'Không có kết quả', en: 'No results found' },
  noGroups: { vi: 'Chưa có nhóm nào', en: 'No groups yet' },
  noDocuments: { vi: 'Chưa có tài liệu nào', en: 'No documents yet' },
  noFeedback: { vi: 'Chưa có phản hồi nào', en: 'No feedback yet' },
  noNotifications: { vi: 'Chưa có thông báo nào', en: 'No notifications' },
  
  // Error states
  ssoTimeout: { vi: 'Hết thời gian SSO', en: 'SSO Timeout' },
  wrongPassword: { vi: 'Mật khẩu sai', en: 'Wrong Password' },
  datacoreTimeout: { vi: 'Hết thời gian Datacore', en: 'Datacore Timeout' },
  dbError: { vi: 'Lỗi cơ sở dữ liệu', en: 'Database Error' },
  libraryTimeout: { vi: 'Hết thời gian Library', en: 'Library Timeout' },
  invalidFile: { vi: 'Tệp không hợp lệ', en: 'Invalid File' },
  fileTooLarge: { vi: 'Tệp quá lớn', en: 'File Too Large' },
  unauthorized: { vi: 'Không có quyền', en: 'Unauthorized' },
  
  // Success messages
  groupCreated: { vi: 'Đã tạo nhóm', en: 'Group created' },
  groupJoined: { vi: 'Đã tham gia nhóm', en: 'Joined group' },
  groupLeft: { vi: 'Đã rời nhóm', en: 'Left group' },
  requestSent: { vi: 'Đã gửi yêu cầu', en: 'Request sent' },
  scheduleCreated: { vi: 'Đã tạo lịch học', en: 'Schedule created' },
  scheduleUpdated: { vi: 'Đã cập nhật lịch học', en: 'Schedule updated' },
  scheduleDeleted: { vi: 'Đã xóa lịch học', en: 'Schedule deleted' },
  feedbackSent: { vi: 'Đã gửi phản hồi', en: 'Feedback sent' },
  progressRecorded: { vi: 'Đã ghi tiến độ', en: 'Progress recorded' },
  
  // Info
  fastSearch: { vi: 'Tìm kiếm nhanh ≤2s với 1000 gia sư', en: 'Fast search ≤2s with 1000 tutors' },
  secureConnection: { vi: 'Kết nối bảo mật TLS 1.2+', en: 'Secure connection TLS 1.2+' },
  encryptedData: { vi: 'Dữ liệu mã hóa AES-256', en: 'AES-256 encrypted data' },
};

export const t = (key: keyof typeof translations, lang: Language): string => {
  return translations[key]?.[lang] || translations[key]?.en || key;
};