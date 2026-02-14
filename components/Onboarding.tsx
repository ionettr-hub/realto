import React from 'react';
import { OnboardingStep } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Button } from './ui/UIComponents';

interface OnboardingProps {
  steps: OnboardingStep[];
  toggleStep: (id: string) => void;
}

export const OnboardingWidget: React.FC<OnboardingProps> = ({ steps, toggleStep }) => {
  const completedCount = steps.filter(s => s.completed).length;
  const progress = (completedCount / steps.length) * 100;

  if (completedCount === steps.length) return null; // Hide when done

  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
            <CardTitle>Getting Started</CardTitle>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded-full">{Math.round(progress)}% Complete</span>
        </div>
        <div className="w-full bg-indigo-100 rounded-full h-2">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-3 mt-4">
          {steps.map((step) => (
            <li 
                key={step.id} 
                className={`flex items-center group cursor-pointer p-2 rounded-lg transition-colors ${step.completed ? 'text-slate-400' : 'text-slate-700 hover:bg-white hover:shadow-sm'}`}
                onClick={() => toggleStep(step.id)}
            >
              <div className={`
                w-5 h-5 rounded-full border flex items-center justify-center mr-3 transition-colors
                ${step.completed ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 group-hover:border-indigo-400'}
              `}>
                {step.completed && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                )}
              </div>
              <span className={step.completed ? 'line-through' : 'font-medium'}>{step.label}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};