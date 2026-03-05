import React, { useState } from 'react';
import { DeviceType } from '../hooks/useMediaQuery';

interface PasswordInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    device: DeviceType;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ value, onChange, error, device }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col w-full gap-[4px]">
            <span className="text-[13px] text-[#BBC6F2] leading-[16px] transition-colors duration-150">
                Пароль
            </span>

            <div className="relative w-full h-[38px]">
                <input
                    type={showPassword ? 'text' : 'password'}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="w-full h-full bg-[#F1F3F6] rounded-[6px] pl-[14px] pr-[48px] text-[13px] outline-none transition-all duration-150"
                    style={{ border: `1px solid ${error ? '#F91717' : '#E8EAF0'}` }}
                    placeholder="Придумайте пароль"
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute cursor-pointer right-0 top-0 w-[38px] h-[38px] flex items-center justify-center bg-center bg-no-repeat`}
                    style={{
                        backgroundImage: showPassword ? "url('/icons/eye1.svg')" : "url('/icons/eye2.svg')"
                    }}
                >
                </button>
            </div>

            {error && (
                <span className="text-[#F91717] text-[13px] leading-[16px]">
                    {error}
                </span>
            )}
        </div>
    );
};

export default PasswordInput;