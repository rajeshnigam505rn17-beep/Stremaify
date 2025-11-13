import React from 'react';

const Spinner: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <div
    className={`${className} border-4 border-white/20 border-t-white rounded-full animate-spin`}
    role="status"
    aria-label="loading"
  >
    <span className="sr-only">Loading...</span>
  </div>
);

export default Spinner;
