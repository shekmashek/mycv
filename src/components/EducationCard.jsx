import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const EducationCard = ({ degree, school, period, description }) => {
  return (
    <div className="flex gap-3 mb-4">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
          <GraduationCap className="text-primary-600" size={16} />
        </div>
      </div>
      <div className="flex-1">
        <h3 className="text-base font-semibold text-gray-800 mb-1 text-print-base">{degree}</h3>
        <h4 className="text-primary-600 font-medium mb-2 text-sm text-print-sm">{school}</h4>
        <div className="flex items-center gap-1 text-gray-600 text-xs mb-2 text-print-xs">
          <Calendar size={12} className="icon-small" />
          <span>{period}</span>
        </div>
        {description && (
          <p className="text-gray-700 text-xs leading-relaxed text-print-xs">{description}</p>
        )}
      </div>
    </div>
  );
};

export default EducationCard;
