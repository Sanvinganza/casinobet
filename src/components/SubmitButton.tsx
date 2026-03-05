import { useFormContext } from '../context/FormContext';
import { DeviceType } from '../hooks/useMediaQuery';

interface SubmitButtonProps {
  device: DeviceType;
}

const SubmitButton = ({ device }: SubmitButtonProps) => {
  const { isSubmitting, formData } = useFormContext();

  return (
    <button
      type="submit"
      disabled={isSubmitting || !formData.ageAgreement || !formData.bonusAgreement}
      className="w-full h-[46px] bg-[#5AB828] rounded-[6px] font-roboto font-medium text-[13px] leading-[16px] tracking-[0.05em] uppercase text-white disabled:opacity-50 disabled:bg-[#4DA41E] transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
    >
      регистрация
    </button>
  );
};

export default SubmitButton;