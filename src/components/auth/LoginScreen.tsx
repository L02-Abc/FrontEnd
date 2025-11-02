import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { BookOpen, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

// Test credentials
const VALID_CREDENTIALS = {
  student: { username: 'student', password: 'student123' },
  tutor: { username: 'tutor', password: 'tutor123' }
};

export const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const { language } = useApp();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSSODialog, setShowSSODialog] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleOpenSSODialog = () => {
    setShowSSODialog(true);
    setError(null);
  };

  const handleSSOLogin = () => {
    if (!credentials.username || !credentials.password) {
      setError(language === 'vi' ? 'Vui lòng nhập tên đăng nhập và mật khẩu' : 'Please enter username and password');
      return;
    }

    setIsLoading(true);
    setError(null);

    // Simulate SSO authentication
    setTimeout(() => {
      // Simulate possible errors (10% chance)
      if (Math.random() < 0.1) {
        const errors = ['ssoTimeout', 'wrongPassword', 'datacoreTimeout'];
        const randomError = errors[Math.floor(Math.random() * errors.length)];
        setError(t(randomError as any, language));
        setIsLoading(false);
      } else {
        // Check credentials
        if (
          (credentials.username === VALID_CREDENTIALS.student.username && credentials.password === VALID_CREDENTIALS.student.password) ||
          (credentials.username === VALID_CREDENTIALS.tutor.username && credentials.password === VALID_CREDENTIALS.tutor.password)
        ) {
          setShowSSODialog(false);
          onLogin(credentials.username);
        } else {
          setError(language === 'vi' ? 'Tên đăng nhập hoặc mật khẩu không đúng' : 'Incorrect username or password');
          setIsLoading(false);
        }
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-2">{t('appName', language)}</h1>
            <p className="text-gray-600">
              {language === 'vi' 
                ? 'Hệ thống gia sư và hướng dẫn học tập' 
                : 'Tutoring and Mentoring System'}
            </p>
          </div>

          {/* Error Alert */}
          {error && !showSSODialog && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* SSO Login Button */}
          <Button
            onClick={handleOpenSSODialog}
            className="w-full h-12"
            size="lg"
          >
            {t('loginWithSSO', language)}
          </Button>

          {/* Test Credentials Info - Development Only */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs font-medium text-blue-900 mb-2">
              {language === 'vi' ? '🔑 Tài khoản thử nghiệm:' : '🔑 Test Accounts:'}
            </p>
            <div className="space-y-1 text-xs text-blue-800">
              <p><strong>Student:</strong> username: <code className="bg-white px-1 rounded">student</code> / password: <code className="bg-white px-1 rounded">student123</code></p>
              <p><strong>Tutor:</strong> username: <code className="bg-white px-1 rounded">tutor</code> / password: <code className="bg-white px-1 rounded">tutor123</code></p>
            </div>
          </div>

          {/* Security Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <span>🔒 {t('secureConnection', language)}</span>
              <span>•</span>
              <span>🔐 {t('encryptedData', language)}</span>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <p className="text-center text-sm text-gray-500 mt-6">
          {language === 'vi'
            ? 'Đăng nhập bằng tài khoản HCMUT của bạn'
            : 'Login with your HCMUT account'}
        </p>
      </div>

      {/* SSO Login Dialog */}
      <Dialog open={showSSODialog} onOpenChange={setShowSSODialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('loginWithSSO', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? 'Nhập thông tin đăng nhập HCMUT_SSO của bạn' 
                : 'Enter your HCMUT_SSO credentials'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">
                {language === 'vi' ? 'Tên đăng nhập' : 'Username'}
              </Label>
              <Input
                id="username"
                placeholder={language === 'vi' ? 'Nhập tên đăng nhập' : 'Enter username'}
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">
                {language === 'vi' ? 'Mật khẩu' : 'Password'}
              </Label>
              <Input
                id="password"
                type="password"
                placeholder={language === 'vi' ? 'Nhập mật khẩu' : 'Enter password'}
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSSOLogin();
                }}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSSODialog(false)} disabled={isLoading}>
              {t('cancel', language)}
            </Button>
            <Button onClick={handleSSOLogin} disabled={isLoading}>
              {isLoading ? t('authorizing', language) : t('login', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};