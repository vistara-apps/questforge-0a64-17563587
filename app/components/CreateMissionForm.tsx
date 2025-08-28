
"use client";

import { useState } from "react";
import { Calendar, Gift, Target } from "lucide-react";

interface CreateMissionFormProps {
  onSubmit: (missionData: any) => void;
  onCancel: () => void;
}

export function CreateMissionForm({ onSubmit, onCancel }: CreateMissionFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    taskRequirements: '',
    rewardAmount: '',
    rewardTokenAddress: '',
    endDate: '',
    maxParticipants: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      startTimestamp: Date.now(),
      endTimestamp: new Date(formData.endDate).getTime(),
      status: 'Active',
      participants: 0,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center gap-md mb-lg">
        <Target className="w-6 h-6 text-accent" />
        <h2 className="text-display text-text">Create New Mission</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-lg">
        <div>
          <label className="block text-sm font-medium text-text mb-sm">Mission Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="input-field w-full"
            placeholder="Enter mission title..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text mb-sm">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input-field w-full h-24"
            placeholder="Describe your mission..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text mb-sm">Task Requirements</label>
          <input
            type="text"
            name="taskRequirements"
            value={formData.taskRequirements}
            onChange={handleChange}
            className="input-field w-full"
            placeholder="e.g., Cast about #QuestForge"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-md">
          <div>
            <label className="block text-sm font-medium text-text mb-sm">Reward Amount</label>
            <div className="relative">
              <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                name="rewardAmount"
                value={formData.rewardAmount}
                onChange={handleChange}
                className="input-field w-full pl-10"
                placeholder="100 USDC"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-sm">End Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="input-field w-full pl-10"
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text mb-sm">Token Contract Address</label>
          <input
            type="text"
            name="rewardTokenAddress"
            value={formData.rewardTokenAddress}
            onChange={handleChange}
            className="input-field w-full"
            placeholder="0x..."
            required
          />
        </div>

        <div className="flex gap-md pt-md">
          <button type="submit" className="btn-primary flex-1">
            Create Mission
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
