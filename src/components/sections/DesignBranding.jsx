import React, { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Upload, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';

const DesignBranding = ({ data, updateData }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  const handleFileSelect = () => {
    setUploadError(null);
    fileInputRef.current.click();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const filePath = `public/logos/${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from('logos')
      .upload(filePath, file);

    setUploading(false);

    if (error) {
      console.error('Upload error:', error);
      setUploadError('Upload failed. Please try again.');
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "Could not upload your logo. Please check the file or try again.",
      });
    } else {
      const { data: publicUrlData } = supabase.storage
        .from('logos')
        .getPublicUrl(filePath);
      
      handleChange('logoUrl', publicUrlData.publicUrl);
      toast({
        title: "Logo Uploaded!",
        description: "Your logo has been successfully uploaded.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Design & Branding
        </h2>
        <p className="text-gray-600">
          Help us understand your visual preferences and brand identity.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Church Logo</Label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept="image/png, image/jpeg, image/svg+xml"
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
            ) : data.logoUrl ? (
              <div className="flex flex-col items-center justify-center">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="text-sm text-gray-600">Logo uploaded successfully!</p>
                <Button variant="link" size="sm" className="mt-2">Change Logo</Button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Click to upload your logo</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG up to 5MB</p>
              </>
            )}
          </div>
          {uploadError && (
            <div className="mt-2 flex items-center text-sm text-red-600">
              <AlertTriangle className="w-4 h-4 mr-2" />
              {uploadError}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="primaryColor">Primary Brand Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="primaryColor"
                type="color"
                value={data.primaryColor || '#3B82F6'}
                onChange={(e) => handleChange('primaryColor', e.target.value)}
                className="w-20 h-11 p-1 cursor-pointer"
              />
              <Input
                value={data.primaryColor || '#3B82F6'}
                onChange={(e) => handleChange('primaryColor', e.target.value)}
                placeholder="#3B82F6"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="secondaryColor">Secondary Brand Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="secondaryColor"
                type="color"
                value={data.secondaryColor || '#10B981'}
                onChange={(e) => handleChange('secondaryColor', e.target.value)}
                className="w-20 h-11 p-1 cursor-pointer"
              />
              <Input
                value={data.secondaryColor || '#10B981'}
                onChange={(e) => handleChange('secondaryColor', e.target.value)}
                placeholder="#10B981"
              />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="fontPreference">Font Preferences</Label>
          <Input
            id="fontPreference"
            value={data.fontPreference || ''}
            onChange={(e) => handleChange('fontPreference', e.target.value)}
            placeholder="e.g., Modern, Traditional, Elegant"
          />
        </div>

        <div>
          <Label htmlFor="stylePreferences">Overall Style Preferences</Label>
          <Textarea
            id="stylePreferences"
            value={data.stylePreferences || ''}
            onChange={(e) => handleChange('stylePreferences', e.target.value)}
            placeholder="Describe your preferred style (e.g., clean and modern, warm and welcoming, traditional)"
          />
        </div>

        <div>
          <Label htmlFor="exampleWebsites">Example Websites You Like</Label>
          <Textarea
            id="exampleWebsites"
            value={data.exampleWebsites || ''}
            onChange={(e) => handleChange('exampleWebsites', e.target.value)}
            placeholder="Share URLs of websites whose design you admire"
          />
        </div>
      </div>
    </div>
  );
};

export default DesignBranding;