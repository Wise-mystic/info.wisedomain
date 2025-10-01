
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const COMMON_PAGES = [
  'Home',
  'About Us',
  'Ministries',
  'Sermons',
  'Events',
  'Gallery',
  'Contact',
  'Give/Donate',
  'Blog',
  'Prayer Requests'
];

const PagesContent = ({ data, updateData }) => {
  const handlePageToggle = (page) => {
    const pages = data.selectedPages || [];
    const updated = pages.includes(page)
      ? pages.filter(p => p !== page)
      : [...pages, page];
    updateData({ ...data, selectedPages: updated });
  };

  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Pages & Content
        </h2>
        <p className="text-gray-600">
          Select the pages you'd like on your website and provide details about your church's content.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-base mb-3 block">Desired Pages *</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {COMMON_PAGES.map((page) => (
              <div key={page} className="flex items-center space-x-2">
                <Checkbox
                  id={page}
                  checked={(data.selectedPages || []).includes(page)}
                  onCheckedChange={() => handlePageToggle(page)}
                />
                <label
                  htmlFor={page}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {page}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor="additionalPages">Additional Pages</Label>
          <Input
            id="additionalPages"
            value={data.additionalPages || ''}
            onChange={(e) => handleChange('additionalPages', e.target.value)}
            placeholder="Any other pages you need? (comma separated)"
          />
        </div>

        <div>
          <Label htmlFor="serviceTimes">Service Times *</Label>
          <Textarea
            id="serviceTimes"
            value={data.serviceTimes || ''}
            onChange={(e) => handleChange('serviceTimes', e.target.value)}
            placeholder="e.g., Sunday: 9:00 AM & 11:00 AM, Wednesday: 7:00 PM"
          />
        </div>

        <div>
          <Label htmlFor="leadershipBios">Leadership Team Information</Label>
          <Textarea
            id="leadershipBios"
            value={data.leadershipBios || ''}
            onChange={(e) => handleChange('leadershipBios', e.target.value)}
            placeholder="Brief bios of pastors and key leaders"
            className="min-h-[120px]"
          />
        </div>

        <div>
          <Label htmlFor="churchHistory">Church History</Label>
          <Textarea
            id="churchHistory"
            value={data.churchHistory || ''}
            onChange={(e) => handleChange('churchHistory', e.target.value)}
            placeholder="Tell us about your church's history and heritage"
          />
        </div>
      </div>
    </div>
  );
};

export default PagesContent;
  