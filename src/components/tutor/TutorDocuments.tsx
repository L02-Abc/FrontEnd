import React, { useState } from 'react';
import { useApp } from '../../lib/context';
import { t } from '../../lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/dialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Upload, FileText, X } from 'lucide-react';
import { mockDocuments, mockGroups } from '../../lib/mockData';
import { Document } from '../../types';
import { toast } from 'sonner@2.0.3';

export const TutorDocuments = () => {
  const { language, currentUser } = useApp();
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    groupId: '',
    fileName: '',
    fileType: 'PDF',
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const managedGroups = mockGroups.filter(g => g.tutorId === currentUser?.id);
  const tutorDocuments = documents.filter(d => 
    d.uploadedBy === currentUser?.id || 
    managedGroups.some(g => g.id === d.groupId)
  );

  const handleFileUpload = (file?: File) => {
    if (!uploadData.groupId || !uploadData.fileName) {
      toast.error(t('error', language), {
        description: language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all fields'
      });
      return;
    }

    setIsUploading(true);

    // Simulate file upload
    setTimeout(() => {
      const random = Math.random();
      
      if (random < 0.05) {
        toast.error(t('invalidFile', language), {
          description: language === 'vi' ? 'Định dạng tệp không được hỗ trợ' : 'File format not supported'
        });
        setIsUploading(false);
      } else if (random < 0.1) {
        toast.error(t('fileTooLarge', language), {
          description: language === 'vi' ? 'Kích thước tệp vượt quá 10MB' : 'File size exceeds 10MB'
        });
        setIsUploading(false);
      } else {
        const newDoc: Document = {
          id: `doc-${Date.now()}`,
          name: uploadData.fileName,
          type: uploadData.fileType,
          fileUrl: 'https://example.com/' + uploadData.fileName,
          uploadedBy: currentUser?.id || '',
          uploadedAt: new Date(),
          groupId: uploadData.groupId,
          access: 'group',
          size: file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '1.5 MB',
        };

        setDocuments([newDoc, ...documents]);
        setShowUploadModal(false);
        setUploadData({ groupId: '', fileName: '', fileType: 'PDF' });
        setIsUploading(false);
        toast.success(t('success', language), {
          description: language === 'vi' ? 'Tài liệu đã được tải lên' : 'Document uploaded successfully'
        });
      }
    }, 2000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadData({
        ...uploadData,
        fileName: file.name,
        fileType: file.type.includes('pdf') ? 'PDF' : file.type.includes('doc') ? 'DOC' : 'FILE',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t('documents', language)}</h1>
          <p className="text-gray-600">
            {language === 'vi' ? 'Quản lý tài liệu cho các nhóm học' : 'Manage documents for your groups'}
          </p>
        </div>
        <Button onClick={() => setShowUploadModal(true)}>
          <Upload className="w-4 h-4 mr-2" />
          {t('upload', language)}
        </Button>
      </div>

      {/* Documents List */}
      <div className="space-y-3">
        {tutorDocuments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">{t('noDocuments', language)}</p>
            </CardContent>
          </Card>
        ) : (
          tutorDocuments.map(doc => {
            const group = managedGroups.find(g => g.id === doc.groupId);
            return (
              <Card key={doc.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4>{doc.name}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          {group && (
                            <>
                              <span>•</span>
                              <span>{group.name}</span>
                            </>
                          )}
                          <span>•</span>
                          <span>{doc.uploadedAt.toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <X className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Upload Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('upload', language)} {t('documents', language)}</DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Tải tài liệu lên cho nhóm học' : 'Upload documents for your group'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>{language === 'vi' ? 'Nhóm' : 'Group'} *</Label>
              <select
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={uploadData.groupId}
                onChange={(e) => setUploadData({ ...uploadData, groupId: e.target.value })}
              >
                <option value="">{language === 'vi' ? 'Chọn nhóm...' : 'Select group...'}</option>
                {managedGroups.map(group => (
                  <option key={group.id} value={group.id}>{group.name}</option>
                ))}
              </select>
            </div>

            {/* Drag and Drop Area */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="mb-2">
                {language === 'vi' 
                  ? 'Kéo thả tệp vào đây hoặc' 
                  : 'Drag and drop files here or'}
              </p>
              <Button 
                variant="outline" 
                onClick={() => document.getElementById('file-input')?.click()}
              >
                {language === 'vi' ? 'Chọn tệp' : 'Choose File'}
              </Button>
              <input
                id="file-input"
                type="file"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setUploadData({
                      ...uploadData,
                      fileName: file.name,
                      fileType: file.type.includes('pdf') ? 'PDF' : file.type.includes('doc') ? 'DOC' : 'FILE',
                    });
                  }
                }}
              />
              <p className="text-xs text-gray-500 mt-2">
                {language === 'vi' 
                  ? 'Hỗ trợ: PDF, DOC, DOCX, PPT, PPTX (tối đa 10MB)' 
                  : 'Supported: PDF, DOC, DOCX, PPT, PPTX (max 10MB)'}
              </p>
            </div>

            <div>
              <Label>{t('fileName', language)} *</Label>
              <Input
                value={uploadData.fileName}
                onChange={(e) => setUploadData({ ...uploadData, fileName: e.target.value })}
                placeholder="document.pdf"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadModal(false)}>
              {t('cancel', language)}
            </Button>
            <Button onClick={() => handleFileUpload()} disabled={isUploading}>
              {isUploading ? t('loading', language) : t('upload', language)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
