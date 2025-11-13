
import React from 'react';

const LikeIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21H9V11l3.329-3.329a1 1 0 011.414 0l.293.293a1 1 0 010 1.414L14 10zM9 11v10H5V11h4z" />
  </svg>
);

export default LikeIcon;
