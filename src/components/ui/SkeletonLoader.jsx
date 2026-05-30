import React from 'react';
import PropTypes from 'prop-types';

export default function SkeletonLoader({ lines = 3, message = "Generating your insight... 💜" }) {
  const widths = ['w-full', 'w-11/12', 'w-4/5', 'w-5/6', 'w-3/4'];
  
  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="w-full animate-pulse flex flex-col gap-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div 
            key={i} 
            className={`h-4 bg-mindcare-card rounded-md ${widths[i % widths.length]}`} 
          />
        ))}
      </div>
      {message && (
        <p className="text-sm text-mindcare-textSecondary italic mt-6 text-center animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}

SkeletonLoader.propTypes = {
  lines: PropTypes.number,
  message: PropTypes.string
};
