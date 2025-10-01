
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const LegalPermissions = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  const handleCheckboxChange = (field, checked) => {
    updateData({ ...data, [field]: checked });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Legal & Permissions
        </h2>
        <p className="text-gray-600">
          Important legal considerations and permissions for your website.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="privacyPolicy">Privacy Policy Requirements</Label>
          <Textarea
            id="privacyPolicy"
            value={data.privacyPolicy || ''}
            onChange={(e) => handleChange('privacyPolicy', e.target.value)}
            placeholder="Do you need a privacy policy? Any specific requirements?"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="photoConsent"
              checked={data.photoConsent || false}
              onCheckedChange={(checked) => handleCheckboxChange('photoConsent', checked)}
            />
            <div className="space-y-1">
              <label
                htmlFor="photoConsent"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Photo & Video Consent
              </label>
              <p className="text-sm text-gray-500">
                I confirm we have permission to use all photos and videos provided
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="copyrightConsent"
              checked={data.copyrightConsent || false}
              onCheckedChange={(checked) => handleCheckboxChange('copyrightConsent', checked)}
            />
            <div className="space-y-1">
              <label
                htmlFor="copyrightConsent"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Copyright & Content Rights
              </label>
              <p className="text-sm text-gray-500">
                I confirm we own or have rights to all content provided
              </p>
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="securityExpectations">Security & Data Protection Expectations</Label>
          <Textarea
            id="securityExpectations"
            value={data.securityExpectations || ''}
            onChange={(e) => handleChange('securityExpectations', e.target.value)}
            placeholder="Any specific security requirements? (e.g., SSL, data encryption, GDPR compliance)"
          />
        </div>

        <div>
          <Label htmlFor="accessibilityRequirements">Accessibility Requirements</Label>
          <Textarea
            id="accessibilityRequirements"
            value={data.accessibilityRequirements || ''}
            onChange={(e) => handleChange('accessibilityRequirements', e.target.value)}
            placeholder="Any specific accessibility standards to meet? (e.g., WCAG compliance)"
          />
        </div>

        <div>
          <Label htmlFor="legalNotes">Additional Legal Notes or Concerns</Label>
          <Textarea
            id="legalNotes"
            value={data.legalNotes || ''}
            onChange={(e) => handleChange('legalNotes', e.target.value)}
            placeholder="Any other legal considerations we should be aware of?"
          />
        </div>
      </div>
    </div>
  );
};

export default LegalPermissions;
  