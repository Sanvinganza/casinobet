import React, { ReactNode } from 'react';
import { DeviceType } from '../hooks/useMediaQuery';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  device: DeviceType;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label, device }) => {
  const getLabelWidth = () => {
    switch(device) {
      case 'mobile': return 'w-full';
      case 'tablet': return 'w-[300px]';
      default: return 'w-[354px]';
    }
  };

  return (
    <label className="flex items-start gap-2 cursor-pointer group">
      <input 
        type="checkbox" 
        className="hidden" 
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      
      <div 
        className={`
          min-w-[18px] min-h-[18px] 
          rounded-[4px] 
          flex items-center justify-center mt-[2px]
          transition-colors duration-150
          ${checked 
            ? 'bg-[#5AB828]' 
            : 'bg-[#F1F3F6] border border-[#E8EAF0] group-hover:border-[#5AB828]'
          }
        `}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.75 3.75L3.75 6.75L8.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        )}
      </div>
      
      {label && (
        <span className={`${getLabelWidth()} text-[#BBC6F2] text-[11px] leading-[14px] group-hover:text-white transition-colors duration-150`}>
          {label}
        </span>
      )}
    </label>
  );
};

export default Checkbox;