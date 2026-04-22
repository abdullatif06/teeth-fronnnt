import React, { useState } from 'react';
import { Tooth } from './Tooth';

export const DentalChart = ({ patientData, onToothSelect }) => {
  // ISO/FDI System (11-18, 21-28, 31-38, 41-48)
  const upperRight = [18, 17, 16, 15, 14, 13, 12, 11];
  const upperLeft = [21, 22, 23, 24, 25, 26, 27, 28];
  const lowerLeft = [31, 32, 33, 34, 35, 36, 37, 38];
  const lowerRight = [48, 47, 46, 45, 44, 43, 42, 41];

  const [selectedTooth, setSelectedTooth] = useState(null);

  const handleToothClick = (number) => {
    setSelectedTooth(number);
    onToothSelect(number);
  };

  const getToothStatus = (number) => {
    const record = patientData?.find(t => t.number === number);
    return record?.status || 'healthy';
  };

  return (
    <div className="dental-chart-container">
      <div className="arch-row upper-arch">
        <div className="arch-half">
          {upperRight.map(num => (
            <Tooth 
              key={num} 
              number={num} 
              status={getToothStatus(num)} 
              onClick={handleToothClick}
              isActive={selectedTooth === num}
            />
          ))}
        </div>
        <div className="arch-divider"></div>
        <div className="arch-half">
          {upperLeft.map(num => (
            <Tooth 
              key={num} 
              number={num} 
              status={getToothStatus(num)} 
              onClick={handleToothClick}
              isActive={selectedTooth === num}
            />
          ))}
        </div>
      </div>

      <div className="arch-row lower-arch">
        <div className="arch-half">
          {lowerRight.map(num => (
            <Tooth 
              key={num} 
              number={num} 
              status={getToothStatus(num)} 
              onClick={handleToothClick}
              isActive={selectedTooth === num}
            />
          ))}
        </div>
        <div className="arch-divider"></div>
        <div className="arch-half">
          {lowerLeft.map(num => (
            <Tooth 
              key={num} 
              number={num} 
              status={getToothStatus(num)} 
              onClick={handleToothClick}
              isActive={selectedTooth === num}
            />
          ))}
        </div>
      </div>

      <div className="treatment-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--status-healthy)' }}></div>
          <span>Healthy</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--status-cavity)' }}></div>
          <span>Cavity</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--status-filling)' }}></div>
          <span>Filling</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--status-crown)' }}></div>
          <span>Crown</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--status-missing)' }}></div>
          <span>Missing</span>
        </div>
      </div>
    </div>
  );
};
