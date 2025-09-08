import React from 'react';

const SkillBar = ({ skill, level, color = 'bg-primary-500' }) => {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-gray-700 font-medium text-sm text-print-sm">{skill}</span>
        <span className="text-gray-600 text-xs text-print-xs">{level}%</span>
      </div>
      <div className="bg-gray-200 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillBar;
