import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormContext } from '../context/FormContext';
import PhoneInput from './PhoneInput';
import PasswordInput from './PasswordInput';
import SubmitButton from './SubmitButton';
import Checkbox from '../ui/Checkbox';
import { DeviceType } from '../hooks/useMediaQuery';

const formSchema = z.object({
    phone: z.string().refine(
        (val) => {
            const numbers = val.replace(/\D/g, '');
            return numbers.length === 11;
        },
        { message: 'Введите корректный номер телефона' }
    ),
    password: z.string().min(6, 'Пароль должен содержать минимум 6 символов'),
    ageAgreement: z.boolean().refine(val => val === true, 'Необходимо подтверждение возраста'),
    bonusAgreement: z.boolean().optional(),
});

type FormInputs = z.infer<typeof formSchema>;

interface FormProps {
    device: DeviceType;
}

const Form: React.FC<FormProps> = ({ device }) => {
    const { formData, updateFormData, submitStatus, setSubmitStatus, setIsSubmitting } = useFormContext();

    const { handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<FormInputs>({
        resolver: zodResolver(formSchema),
        defaultValues: formData,
    });

    const phoneValue = watch('phone');
    const passwordValue = watch('password');
    const ageValue = watch('ageAgreement');
    const bonusValue = watch('bonusAgreement');

    useEffect(() => {
        const subscription = watch((value) => {
            updateFormData(value as FormInputs);
        });
        return () => subscription.unsubscribe();
    }, [watch, updateFormData]);

    const onSubmit = async (data: FormInputs) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSubmitStatus('success');
            reset();
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const getFormWidth = () => {
        switch(device) {
            case 'mobile': return '100%';
            case 'tablet': return '340px';
            case 'desktop': return '380px';
            default: return '380px';
        }
    };

    const getPaddingClass = () => {
        switch(device) {
            case 'mobile': return 'py-[36px] px-[48px]';
            case 'tablet': return 'py-[60px] px-[40px]';
            default: return '';
        }
    };

    const isMobile = device === 'mobile';
    const isTablet = device === 'tablet';

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={`flex flex-col items-center gap-[22px] ${getPaddingClass()}`} style={{ width: getFormWidth() }}>
            <h2 className="w-full text-white font-roboto font-medium text-[23px] leading-[28px]">
                Регистрация
            </h2>

            <div className="flex gap-2 flex-col w-full">
                <PhoneInput
                    value={phoneValue || ''}
                    onChange={(val) => setValue('phone', val, { shouldValidate: true })}
                    error={errors.phone?.message}
                    device={device}
                />

                <PasswordInput
                    value={passwordValue || ''}
                    onChange={(val) => setValue('password', val, { shouldValidate: true })}
                    error={errors.password?.message}
                    device={device}
                />
            </div>

            <div className="flex flex-col w-full gap-[8px]">
                <Checkbox
                    checked={ageValue || false}
                    onChange={(checked) => setValue('ageAgreement', checked, { shouldValidate: true })}
                    label={
                        <>
                            Мне больше 21 года.<br /> Я согласен и принимаю{' '}
                            <span className="underline">«Правила приема ставок»</span>
                            {' '}и{' '}
                            <span className="underline">«Политику{!isMobile && !isTablet && <br />} конфиденциальности»</span>
                        </>
                    }
                    device={device}
                />

                <Checkbox
                    checked={bonusValue || false}
                    onChange={(checked) => setValue('bonusAgreement', checked)}
                    label={
                        <>
                            Я принимаю участие и согласен с <span className="underline">условиями бонуса</span>
                        </>
                    }
                    device={device}
                />
            </div>

            <SubmitButton device={device} />

            {submitStatus === 'error' && (
                <div className="text-[#F91717] text-[13px] text-center w-full">
                    Пользователь с таким номером телефона уже существует
                </div>
            )}
        </form>
    );
};

export default Form;