import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Search, FileText, Download, ExternalLink, AlertCircle } from 'lucide-react';
import { mockDocuments } from '../../lib/mockData';
import { Document } from '../../types';
import { toast } from 'sonner@2.0.3';

export const StudentDocuments = () => {
  const { language } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredDocuments = mockDocuments.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpen = (doc: Document) => {
    setIsLoading(true);
    setError(null);

    // Simulate library API call
    setTimeout(() => {
      const random = Math.random();
      
      if (random < 0.1) {
        // Simulate timeout error
        setError(t('libraryTimeout', language));
        setIsLoading(false);
      } else if (random < 0.15) {
        // Simulate not found error
        toast.error(t('error', language), {
          description: language === 'vi' ? 'Không tìm thấy tài liệu' : 'Document not found'
        });
        setIsLoading(false);
      } else {
        // Success
        window.open(doc.fileUrl, '_blank');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleDownload = (doc: Document) => {
    toast.success(t('success', language), {
      description: language === 'vi' ? `Đang tải xuống ${doc.name}` : `Downloading ${doc.name}`
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{t('documents', language)}</h1>
        <p className="text-gray-600">
          {language === 'vi' 
            ? 'Tài liệu học tập và tài nguyên khóa học' 
            : 'Study materials and course resources'}
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          placeholder={language === 'vi' ? 'Tìm kiếm tài liệu...' : 'Search documents...'}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Documents Table */}
      <div className="bg-white rounded-lg border">
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">{t('noDocuments', language)}</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('fileName', language)}</TableHead>
                <TableHead>{t('fileType', language)}</TableHead>
                <TableHead>{t('updatedAt', language)}</TableHead>
                <TableHead>{t('access', language)}</TableHead>
                <TableHead className="text-right">{language === 'vi' ? 'Hành động' : 'Actions'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <div>
                        <div>{doc.name}</div>
                        {doc.size && (
                          <div className="text-xs text-gray-500">{doc.size}</div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{doc.type}</Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {doc.uploadedAt.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
                  </TableCell>
                  <TableCell>
                    <Badge variant={doc.access === 'public' ? 'default' : 'secondary'}>
                      {doc.access === 'public' 
                        ? (language === 'vi' ? 'Công khai' : 'Public') 
                        : (language === 'vi' ? 'Nhóm' : 'Group')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpen(doc)}
                        disabled={isLoading}
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        {t('open', language)}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownload(doc)}
                      >
                        <Download className="w-4 h-4 mr-1" />
                        {t('download', language)}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          💡 {language === 'vi' 
            ? 'Tài liệu được tích hợp từ HCMUT Library. Thời gian tải trung bình < 2 giây.' 
            : 'Documents integrated from HCMUT Library. Average load time < 2 seconds.'}
        </p>
      </div>
    </div>
  );
};
