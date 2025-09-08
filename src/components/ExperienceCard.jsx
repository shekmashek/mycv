import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

const ExperienceCard = ({ title, company, location, period, description, technologies }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow mb-4 experience-card-compact">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1 text-print-base">{title}</h3>
          <h4 className="text-base font-medium text-primary-600 mb-2 text-print-sm">{company}</h4>
        </div>
        <div className="flex flex-col text-xs text-gray-600 text-print-xs">
          <div className="flex items-center gap-1 mb-1">
            <Calendar size={12} className="icon-small" />
            <span>{period}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={12} className="icon-small" />
            <span>{location}</span>
          </div>
        </div>
      </div>
      
      <p className="text-gray-700 leading-relaxed mb-3 text-sm text-print-sm">{description}</p>
      
      {technologies && (
        <div className="flex flex-wrap gap-1">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-primary-50 text-primary-700 px-2 py-1 rounded-full text-xs font-medium skill-badge"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceCard;
