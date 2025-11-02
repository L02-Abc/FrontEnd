import React, { useEffect } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { BookOpen } from 'lucide-react';

interface AuthorizeScreenProps {
  username: string;
  onAuthorized: (role: 'student' | 'tutor') => void;
}

export const AuthorizeScreen = ({ username, onAuthorized }: AuthorizeScreenProps) => {
  const { language } = useApp();

  useEffect(() => {
    // Simulate authorization and role fetching from HCMUT_DATACORE
    const timer = setTimeout(() => {
      // Determine role based on username
      const role = username === 'student' ? 'student' : 'tutor';
      onAuthorized(role);
    }, 2000);

    return () => clearTimeout(timer);
  }, [username, onAuthorized]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl mb-6 animate-pulse">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-xl mb-2">{t('authorizing', language)}</h2>
        <p className="text-gray-600">
          {language === 'vi' 
            ? 'Đang xác thực và tải thông tin người dùng...' 
            : 'Authenticating and loading user information...'}
        </p>
        
        {/* Loading dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};