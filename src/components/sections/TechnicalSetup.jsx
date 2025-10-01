
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const TechnicalSetup = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Technical Setup
        </h2>
        <p className="text-gray-600">
          Let us know about your technical preferences and existing setup.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="domainName">Domain Name</Label>
          <Input
            id="domainName"
            value={data.domainName || ''}
            onChange={(e) => handleChange('domainName', e.target.value)}
            placeholder="e.g., www.yourchurch.org (if you already have one)"
          />
        </div>

        <div>
          <Label htmlFor="hostingProvider">Current Hosting Provider (if any)</Label>
          <Input
            id="hostingProvider"
            value={data.hostingProvider || ''}
            onChange={(e) => handleChange('hostingProvider', e.target.value)}
            placeholder="e.g., Hostinger, GoDaddy, Bluehost, or None"
          />
        </div>

        <div>
          <Label htmlFor="cmsPreference">Preferred Content Management System (CMS)</Label>
          <Input
            id="cmsPreference"
            value={data.cmsPreference || ''}
            onChange={(e) => handleChange('cmsPreference', e.target.value)}
            placeholder="e.g., WordPress, Custom, No Preference"
          />
        </div>

        <div>
          <Label htmlFor="adminUsers">Who Will Manage the Website?</Label>
          <Textarea
            id="adminUsers"
            value={data.adminUsers || ''}
            onChange={(e) => handleChange('adminUsers', e.target.value)}
            placeholder="List names and roles of people who will need admin access"
          />
        </div>

        <div>
          <Label htmlFor="technicalNotes">Additional Technical Requirements or Notes</Label>
          <Textarea
            id="technicalNotes"
            value={data.technicalNotes || ''}
            onChange={(e) => handleChange('technicalNotes', e.target.value)}
            placeholder="Any specific technical requirements or concerns?"
          />
        </div>
      </div>
    </div>
  );
};

export default TechnicalSetup;
  