
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const GeneralInformation = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          General Information
        </h2>
        <p className="text-gray-600">
          Let's start with the basics about your church and what you hope to achieve with your new website.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="churchName">Church Name *</Label>
          <Input
            id="churchName"
            value={data.churchName || ''}
            onChange={(e) => handleChange('churchName', e.target.value)}
            placeholder="e.g., Grace Community Church"
          />
        </div>

        <div>
          <Label htmlFor="address">Church Address *</Label>
          <Input
            id="address"
            value={data.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="123 Main Street, City, State, ZIP"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={data.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="(555) 123-4567"
            />
          </div>
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={data.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="info@church.org"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="mission">Mission Statement</Label>
          <Textarea
            id="mission"
            value={data.mission || ''}
            onChange={(e) => handleChange('mission', e.target.value)}
            placeholder="What is your church's mission?"
          />
        </div>

        <div>
          <Label htmlFor="vision">Vision Statement</Label>
          <Textarea
            id="vision"
            value={data.vision || ''}
            onChange={(e) => handleChange('vision', e.target.value)}
            placeholder="What is your church's vision for the future?"
          />
        </div>

        <div>
          <Label htmlFor="websiteGoals">Website Goals *</Label>
          <Textarea
            id="websiteGoals"
            value={data.websiteGoals || ''}
            onChange={(e) => handleChange('websiteGoals', e.target.value)}
            placeholder="What do you want to achieve with your new website? (e.g., reach new members, share sermons, facilitate online giving)"
          />
        </div>

        <div>
          <Label htmlFor="targetAudience">Target Audience</Label>
          <Textarea
            id="targetAudience"
            value={data.targetAudience || ''}
            onChange={(e) => handleChange('targetAudience', e.target.value)}
            placeholder="Who is your primary audience? (e.g., families, young adults, seniors)"
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralInformation;
  