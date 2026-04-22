import React from 'react';

export const Tooth = ({ number, status, onClick, isActive }) => {
  return (
    <div 
      className={`tooth-item tooth-status-${status} ${isActive ? 'active-tooth' : ''}`}
      onClick={() => onClick(number)}
      title={`Tooth ${number}: ${status}`}
    >
      <div className="tooth-shape">
        {isActive && <div className="selection-ring"></div>}
      </div>
      <span className="tooth-number">{number}</span>
    </div>
  );
};
