import React, { useState, useEffect } from 'react';
import { DeviceType } from '../hooks/useMediaQuery';

interface PhoneInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    device: DeviceType;
}

const PhoneInput: React.FC<PhoneInputProps> = ({ value, onChange, error, device }) => {
    const [touched, setTouched] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (value === '') {
            setTouched(false);
        }
    }, [value]);

    const formatPhoneNumber = (val: string) => {
        const numbers = val.replace(/\D/g, '');

        if (numbers.length <= 5) return `+375 (${numbers.slice(3, 5)}`;
        if (numbers.length <= 7) return `+375 (${numbers.slice(3, 5)}) ${numbers.slice(5, 7)}`;
        if (numbers.length <= 9) return `+375 (${numbers.slice(3, 5)}) ${numbers.slice(5, 7)}-${numbers.slice(7, 9)}`;
        return `+375 (${numbers.slice(3, 5)}) ${numbers.slice(5, 7)}-${numbers.slice(7, 9)}-${numbers.slice(9, 11)}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

        if (inputValue === '+375 (') {
            onChange('');
            setTouched(false);
            return;
        }

        const formatted = formatPhoneNumber(inputValue);
        onChange(formatted);
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
        if (value.length > 0) {
            setTouched(true);
        }
    };

    const showError = touched && error && value.length > 0;
    
    const getPlaceholder = () => {
        switch(device) {
            case 'mobile': return "(29) 12";
            case 'tablet': return "(29) 123-45-67";
            default: return "(29) 123-45-67";
        }
    };

    return (
        <div className="flex flex-col w-full gap-[4px]">
            <span className="text-[13px] text-[#BBC6F2] leading-[16px] transition-colors duration-150">
                Номер телефона
            </span>

            <div className="relative w-full h-[38px]">
                <div className="absolute left-[1px] top-1/2 -translate-y-1/2 w-[44px] h-[36px] bg-white rounded-[6px] flex items-center justify-center gap-[8px] px-[13px] py-[9px] z-10">
                    <div className="w-[18px] h-[12px] bg-[url('/icons/flag.svg')]" />
                </div>

                <input
                    type="tel"
                    value={value}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className="w-full h-full bg-[#F1F3F6] rounded-[6px] pl-[59px] pr-[14px] text-[13px] outline-none transition-all duration-150"
                    style={{ border: `1px solid ${showError ? '#F91717' : '#E8EAF0'}` }}
                    placeholder={getPlaceholder()}
                />
            </div>
            
            {showError && (
                <span className="text-[#F91717] text-[13px] leading-[16px]">
                    {error}
                </span>
            )}
        </div>
    );
};

export default PhoneInput;