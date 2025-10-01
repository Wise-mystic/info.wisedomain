
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const FEATURES = [
  'Online Giving/Donations',
  'Events Calendar',
  'Sermon Audio/Video Uploads',
  'Livestream Integration',
  'Newsletter Signup',
  'Prayer Request Form',
  'Blog/News Section',
  'Member Portal/Login',
  'Small Groups Directory',
  'Volunteer Signup',
  'Photo Gallery',
  'Contact Form'
];

const FeaturesFunction = ({ data, updateData }) => {
  const handleFeatureToggle = (feature) => {
    const features = data.selectedFeatures || [];
    const updated = features.includes(feature)
      ? features.filter(f => f !== feature)
      : [...features, feature];
    updateData({ ...data, selectedFeatures: updated });
  };

  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Features & Functions
        </h2>
        <p className="text-gray-600">
          Select the features and functionality you'd like on your website.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-base mb-3 block">Desired Features *</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FEATURES.map((feature) => (
              <div key={feature} className="flex items-center space-x-2">
                <Checkbox
                  id={feature}
                  checked={(data.selectedFeatures || []).includes(feature)}
                  onCheckedChange={() => handleFeatureToggle(feature)}
                />
                <label
                  htmlFor={feature}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {feature}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor="additionalFeatures">Additional Features or Custom Functionality</Label>
          <Textarea
            id="additionalFeatures"
            value={data.additionalFeatures || ''}
            onChange={(e) => handleChange('additionalFeatures', e.target.value)}
            placeholder="Describe any other features you need"
          />
        </div>

        <div>
          <Label htmlFor="integrations">Third-Party Integrations</Label>
          <Textarea
            id="integrations"
            value={data.integrations || ''}
            onChange={(e) => handleChange('integrations', e.target.value)}
            placeholder="e.g., Planning Center, Mailchimp, YouTube, Facebook, etc."
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturesFunction;
  