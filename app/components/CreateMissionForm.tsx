"use client";

import { useState } from "react";
import { Calendar, Gift, Target, Users, X, CheckCircle, AlertCircle } from "lucide-react";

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
    maxParticipants: '100',
    verificationLogic: 'Manual verification',
  });

  const [formStep, setFormStep] = useState(1);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateStep = (step: number) => {
    const errors: Record<string, string> = {};
    
    if (step === 1) {
      if (!formData.title.trim()) errors.title = "Title is required";
      if (!formData.description.trim()) errors.description = "Description is required";
      if (!formData.taskRequirements.trim()) errors.taskRequirements = "Task requirements are required";
    } else if (step === 2) {
      if (!formData.rewardAmount.trim()) errors.rewardAmount = "Reward amount is required";
      if (!formData.rewardTokenAddress.trim()) errors.rewardTokenAddress = "Token address is required";
      if (!formData.endDate) errors.endDate = "End date is required";
      
      // Validate token address format (simple check)
      if (formData.rewardTokenAddress && !formData.rewardTokenAddress.startsWith('0x')) {
        errors.rewardTokenAddress = "Token address should start with 0x";
      }
      
      // Validate end date is in the future
      if (formData.endDate) {
        const endDate = new Date(formData.endDate);
        if (endDate <= new Date()) {
          errors.endDate = "End date must be in the future";
        }
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(formStep)) {
      setFormStep(2);
    }
  };

  const handlePrevStep = () => {
    setFormStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(formStep)) {
      onSubmit({
        ...formData,
        startTimestamp: Date.now(),
        endTimestamp: new Date(formData.endDate).getTime(),
        status: 'Active',
        participants: 0,
        maxParticipants: parseInt(formData.maxParticipants) || 100,
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-lg">
        <div className="flex items-center gap-md">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-display text-text">Create Mission</h2>
        </div>
        <button 
          type="button" 
          onClick={onCancel}
          className="btn-icon"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {/* Step indicator */}
      <div className="flex items-center mb-lg">
        <div className={`flex-1 h-1 rounded-l-full ${formStep === 1 ? 'bg-accent' : 'bg-accent'}`}></div>
        <div className={`flex-1 h-1 rounded-r-full ${formStep === 2 ? 'bg-accent' : 'bg-border'}`}></div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-lg">
        {formStep === 1 ? (
          <>
            <div>
              <label className="input-label" htmlFor="title">Mission Title</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`input-field ${formErrors.title ? 'border-error' : ''}`}
                placeholder="Enter a catchy mission title..."
              />
              {formErrors.title && <p className="input-error">{formErrors.title}</p>}
            </div>

            <div>
              <label className="input-label" htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={`input-field h-24 ${formErrors.description ? 'border-error' : ''}`}
                placeholder="Describe what participants need to do..."
              />
              {formErrors.description && <p className="input-error">{formErrors.description}</p>}
            </div>

            <div>
              <label className="input-label" htmlFor="taskRequirements">Task Requirements</label>
              <input
                id="taskRequirements"
                type="text"
                name="taskRequirements"
                value={formData.taskRequirements}
                onChange={handleChange}
                className={`input-field ${formErrors.taskRequirements ? 'border-error' : ''}`}
                placeholder="e.g., Cast about #QuestForge"
              />
              {formErrors.taskRequirements && <p className="input-error">{formErrors.taskRequirements}</p>}
            </div>

            <div className="pt-md">
              <button 
                type="button" 
                onClick={handleNextStep}
                className="btn-accent w-full flex items-center justify-center"
              >
                Continue
                <CheckCircle className="ml-sm w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-md">
              <div>
                <label className="input-label" htmlFor="rewardAmount">Reward Amount</label>
                <div className="relative">
                  <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    id="rewardAmount"
                    type="text"
                    name="rewardAmount"
                    value={formData.rewardAmount}
                    onChange={handleChange}
                    className={`input-field pl-10 ${formErrors.rewardAmount ? 'border-error' : ''}`}
                    placeholder="100 USDC"
                  />
                </div>
                {formErrors.rewardAmount && <p className="input-error">{formErrors.rewardAmount}</p>}
              </div>

              <div>
                <label className="input-label" htmlFor="endDate">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    id="endDate"
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className={`input-field pl-10 ${formErrors.endDate ? 'border-error' : ''}`}
                  />
                </div>
                {formErrors.endDate && <p className="input-error">{formErrors.endDate}</p>}
              </div>
            </div>

            <div>
              <label className="input-label" htmlFor="rewardTokenAddress">Token Contract Address</label>
              <input
                id="rewardTokenAddress"
                type="text"
                name="rewardTokenAddress"
                value={formData.rewardTokenAddress}
                onChange={handleChange}
                className={`input-field ${formErrors.rewardTokenAddress ? 'border-error' : ''}`}
                placeholder="0x..."
              />
              {formErrors.rewardTokenAddress && <p className="input-error">{formErrors.rewardTokenAddress}</p>}
            </div>

            <div>
              <label className="input-label" htmlFor="maxParticipants">Max Participants</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  id="maxParticipants"
                  type="number"
                  name="maxParticipants"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="100"
                  min="1"
                />
              </div>
            </div>

            <div className="bg-warning/10 border border-warning/20 rounded-md p-sm flex items-start gap-sm">
              <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted">
                Make sure the token contract address is correct. Once created, mission details cannot be modified.
              </p>
            </div>

            <div className="flex gap-md pt-md">
              <button 
                type="button" 
                onClick={handlePrevStep}
                className="btn-secondary flex-1"
              >
                Back
              </button>
              <button 
                type="submit" 
                className="btn-primary flex-1 flex items-center justify-center"
              >
                <Target className="mr-sm w-4 h-4" />
                Create Mission
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
