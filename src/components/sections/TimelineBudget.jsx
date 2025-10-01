
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const TimelineBudget = ({ data, updateData }) => {
  const handleChange = (field, value) => {
    updateData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Timeline & Budget
        </h2>
        <p className="text-gray-600">
          Let us know your timeline expectations and budget considerations.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="launchDate">Desired Launch Date</Label>
          <Input
            id="launchDate"
            type="date"
            value={data.launchDate || ''}
            onChange={(e) => handleChange('launchDate', e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="budgetRange">Budget Range</Label>
          <Input
            id="budgetRange"
            value={data.budgetRange || ''}
            onChange={(e) => handleChange('budgetRange', e.target.value)}
            placeholder="e.g., $2,000 - $5,000"
          />
        </div>

        <div>
          <Label htmlFor="milestones">Important Milestones or Deadlines</Label>
          <Textarea
            id="milestones"
            value={data.milestones || ''}
            onChange={(e) => handleChange('milestones', e.target.value)}
            placeholder="Any specific dates or events we should be aware of?"
          />
        </div>

        <div>
          <Label htmlFor="priorityFeatures">Priority Features (Must-Haves vs Nice-to-Haves)</Label>
          <Textarea
            id="priorityFeatures"
            value={data.priorityFeatures || ''}
            onChange={(e) => handleChange('priorityFeatures', e.target.value)}
            placeholder="Which features are essential for launch vs. can be added later?"
          />
        </div>

        <div>
          <Label htmlFor="budgetNotes">Additional Budget or Timeline Notes</Label>
          <Textarea
            id="budgetNotes"
            value={data.budgetNotes || ''}
            onChange={(e) => handleChange('budgetNotes', e.target.value)}
            placeholder="Any flexibility or constraints we should know about?"
          />
        </div>
      </div>
    </div>
  );
};

export default TimelineBudget;
  