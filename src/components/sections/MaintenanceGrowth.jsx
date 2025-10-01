
import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const MaintenanceGrowth = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Maintenance & Growth
        </h2>
        <p className="text-gray-600">
          Help us understand your long-term plans for the website.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="updateFrequency">How Often Will You Update Content?</Label>
          <Textarea
            id="updateFrequency"
            value={data.updateFrequency || ''}
            onChange={(e) => handleChange('updateFrequency', e.target.value)}
            placeholder="e.g., Weekly sermons, monthly events, occasional news"
          />
        </div>

        <div>
          <Label htmlFor="contentManagers">Who Will Manage Content Updates?</Label>
          <Textarea
            id="contentManagers"
            value={data.contentManagers || ''}
            onChange={(e) => handleChange('contentManagers', e.target.value)}
            placeholder="Names and roles of people responsible for updates"
          />
        </div>

        <div>
          <Label htmlFor="trainingNeeds">Training Needs</Label>
          <Textarea
            id="trainingNeeds"
            value={data.trainingNeeds || ''}
            onChange={(e) => handleChange('trainingNeeds', e.target.value)}
            placeholder="Do you need training on how to update the website?"
          />
        </div>

        <div>
          <Label htmlFor="futureFeatures">Future Features or Expansion Plans</Label>
          <Textarea
            id="futureFeatures"
            value={data.futureFeatures || ''}
            onChange={(e) => handleChange('futureFeatures', e.target.value)}
            placeholder="What features might you want to add in the future?"
          />
        </div>

        <div>
          <Label htmlFor="maintenanceSupport">Ongoing Maintenance & Support Preferences</Label>
          <Textarea
            id="maintenanceSupport"
            value={data.maintenanceSupport || ''}
            onChange={(e) => handleChange('maintenanceSupport', e.target.value)}
            placeholder="Would you like ongoing support? What level of service?"
          />
        </div>
      </div>
    </div>
  );
};

export default MaintenanceGrowth;
  