import React, { useState } from 'react';
import { useApp } from '../lib/context';
import { t } from '../lib/translations';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './ui/sheet';
import { Bell, User, Settings, LogOut, Menu, MessageSquare, LayoutDashboard, Users, BookOpen, FileText, ClipboardList, Calendar, TrendingUp } from 'lucide-react';
import { mockNotifications } from '../lib/mockData';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Layout = ({ children, currentPage, onNavigate }: LayoutProps) => {
  const { language, setLanguage, currentUser, setIsAuthenticated, setCurrentUser } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    onNavigate('login');
  };

  const studentNavItems = [
    { id: 'student-dashboard', label: t('dashboard', language), icon: LayoutDashboard },
    { id: 'student-groups', label: t('groups', language), icon: Users },
    { id: 'student-classes', label: language === 'vi' ? 'Lớp học' : 'Classes', icon: BookOpen },
    { id: 'student-tutors', label: t('tutors', language), icon: User },
    { id: 'student-documents', label: t('documents', language), icon: FileText },
    { id: 'student-feedback', label: t('feedback', language), icon: MessageSquare },
  ];

  const tutorNavItems = [
    { id: 'tutor-dashboard', label: t('dashboard', language), icon: LayoutDashboard },
    { id: 'tutor-manage-class', label: t('manageClass', language), icon: Users },
    { id: 'tutor-progress', label: t('progress', language), icon: TrendingUp },
    { id: 'tutor-feedback', label: t('feedbackHistory', language), icon: MessageSquare },
    { id: 'tutor-settings', label: t('settings', language), icon: Settings },
  ];

  const navItems = currentUser?.role === 'student' ? studentNavItems : tutorNavItems;

  const userNotifications = mockNotifications.filter(n => n.userId === currentUser?.id);
  const unreadCount = userNotifications.filter(n => !n.read).length;

  const NavContent = () => (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              setMobileMenuOpen(false);
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentPage === item.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-6">
                <div className="mb-6">
                  <h2 className="text-lg">{t('appName', language)}</h2>
                </div>
                <NavContent />
              </SheetContent>
            </Sheet>
            
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h1 className="text-lg">{t('appName', language)}</h1>
            </div>
            
            <Badge variant={currentUser?.role === 'student' ? 'default' : 'secondary'}>
              {t(currentUser?.role || 'student', language)}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switch */}
            <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1">
              <Button
                variant={language === 'vi' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLanguage('vi')}
                className="h-7 px-3"
              >
                VI
              </Button>
              <Button
                variant={language === 'en' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLanguage('en')}
                className="h-7 px-3"
              >
                EN
              </Button>
            </div>

            {/* Notifications */}
            <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" type="button">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="px-3 py-2 border-b">
                  <p>{t('notifications', language)}</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {userNotifications.length === 0 ? (
                    <div className="px-3 py-8 text-center text-gray-500">
                      {t('noNotifications', language)}
                    </div>
                  ) : (
                    userNotifications.map((notif) => (
                      <DropdownMenuItem key={notif.id} className="flex flex-col items-start px-3 py-3">
                        <div className="flex items-start justify-between w-full gap-2">
                          <div className="flex-1">
                            <p className="text-sm">{notif.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                          </div>
                          {!notif.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1" />
                          )}
                        </div>
                        <span className="text-xs text-gray-400 mt-1">
                          {notif.createdAt.toLocaleDateString()}
                        </span>
                      </DropdownMenuItem>
                    ))
                  )}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2" type="button">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser?.avatar} />
                    <AvatarFallback>
                      {currentUser?.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-3 border-b">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={currentUser?.avatar} />
                      <AvatarFallback>
                        {currentUser?.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm">{currentUser?.name}</p>
                      <p className="text-xs text-gray-500">{currentUser?.email}</p>
                      {currentUser?.studentId && (
                        <p className="text-xs text-gray-500">ID: {currentUser?.studentId}</p>
                      )}
                    </div>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('profile')}>
                  <User className="w-4 h-4 mr-2" />
                  {t('profile', language)}
                </DropdownMenuItem>
                {currentUser?.role === 'tutor' && (
                  <DropdownMenuItem onClick={() => onNavigate('tutor-feedback')}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    {t('viewFeedback', language)}
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => onNavigate(currentUser?.role === 'student' ? 'student-settings' : 'tutor-settings')}>
                  <Settings className="w-4 h-4 mr-2" />
                  {t('settings', language)}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('logout', language)}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-57px)] sticky top-[57px]">
          <div className="p-4">
            <NavContent />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};