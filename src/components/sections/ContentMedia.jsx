import React, { useState, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Upload, Loader2, CheckCircle, AlertTriangle, Paperclip } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';

const FileUpload = ({ label, description, bucket, fileType, data, updateData, fieldName }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = () => {
    setUploadError(null);
    fileInputRef.current.click();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const filePath = `public/${bucket}/${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    setUploading(false);

    if (error) {
      console.error('Upload error:', error);
      setUploadError('Upload failed. Please try again.');
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: `Could not upload your ${fileType}. Please try again.`,
      });
    } else {
      const { data: publicUrlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);
      
      const currentFiles = data[fieldName] || [];
      updateData({ ...data, [fieldName]: [...currentFiles, { name: file.name, url: publicUrlData.publicUrl }] });
      toast({
        title: `${fileType} Uploaded!`,
        description: `Your ${fileType} has been successfully uploaded.`,
      });
    }
  };

  const uploadedFiles = data[fieldName] || [];

  return (
    <div>
      <Label>{label}</Label>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        multiple={false}
      />
      <div
        onClick={handleFileSelect}
        className="mt-2 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
      >
        {uploading ? (
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 mx-auto mb-2 text-blue-500 animate-spin" />
            <p className="text-sm text-gray-600">Uploading...</p>
          </div>
        ) : (
          <>
            <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600">Click to upload {fileType}</p>
            <p className="text-xs text-gray-400 mt-1">{description}</p>
          </>
        )}
      </div>
      {uploadError && (
        <div className="mt-2 flex items-center text-sm text-red-600">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {uploadError}
        </div>
      )}
      {uploadedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="font-semibold text-sm">Uploaded {fileType}s:</h4>
          {uploadedFiles.map((file, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
              <div className="flex items-center gap-2">
                <Paperclip className="w-4 h-4 text-gray-500" />
                <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline truncate">
                  {file.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


const ContentMedia = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Content & Media
        </h2>
        <p className="text-gray-600">
          Share your existing content and media assets with us.
        </p>
      </div>

      <div className="space-y-4">
        <FileUpload
          label="Upload Photos"
          description="Church building, events, people, etc."
          bucket="photos"
          fileType="photo"
          data={data}
          updateData={updateData}
          fieldName="photos"
        />
        <FileUpload
          label="Upload Videos"
          description="Sermons, testimonies, promotional videos"
          bucket="videos"
          fileType="video"
          data={data}
          updateData={updateData}
          fieldName="videos"
        />
        <FileUpload
          label="Upload Documents"
          description="Text content, PDFs, brochures"
          bucket="documents"
          fileType="document"
          data={data}
          updateData={updateData}
          fieldName="documents"
        />

        <div>
          <Label htmlFor="socialMedia">Social Media Links</Label>
          <Textarea
            id="socialMedia"
            value={data.socialMedia || ''}
            onChange={(e) => handleChange('socialMedia', e.target.value)}
            placeholder="Facebook, Instagram, YouTube, Twitter, etc. (one per line)"
          />
        </div>

        <div>
          <Label htmlFor="existingContent">Existing Website or Content Links</Label>
          <Input
            id="existingContent"
            value={data.existingContent || ''}
            onChange={(e) => handleChange('existingContent', e.target.value)}
            placeholder="Link to current website or content repository"
          />
        </div>
      </div>
    </div>
  );
};

export default ContentMedia;