import type { ReactNode } from "react"
import { useMediaQuery } from "../hooks/useMediaQuery";

type LayoutProps = {
    children?: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
    const device = useMediaQuery();

    return (<div className="relative w-[100vw] h-[100vh] bg-[#52098B] overflow-hidden">
        {children}
        
        {/* Десктоп версия (1920px) */}
        {device === 'desktop' && (
            <>
                <div className="absolute z-4 w-[741px] bg-cover bg-center h-[1075px] left-[43px] bottom-0 bg-[url('/images/zeus.png')] "></div>
                <div className="absolute z-3 w-[563px] h-[735px] left-0 bottom-0 bg-[url('/images/fragment.png')]"></div>
                <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[12px] top-[328px] bg-[rgba(171,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>
                <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[1022px] top-[-1304px] bg-[rgba(113,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>
                <div className="absolute z-3 w-[332px] h-[41px] left-[calc(50%-166px)] 2xl:left-[calc(50%-250px)] xl:left-[calc(50%-453px)] top-[80px] bg-[url('/images/Logo.png')]"></div>
                <div className="absolute z-4 bg-cover bg-center w-[387px] h-[387px] right-[393px] top-[27px] bg-[url('/images/Gold1.png')]"></div>
                <div className="absolute z-4 bg-cover bg-center w-[458px] h-[262px] right-[565px] bottom-0 bg-[url('/images/Gold2.png')]"></div>
            </>
        )}

        {/* Планшетная версия (768px - 1279px) */}
        {device === 'tablet' && (
            <>
                <div className="absolute z-4 w-[741px] bg-cover bg-center h-[1075px] left-[43px] bottom-0 bg-[url('/images/zeus.png')] "></div>
                <div className="absolute z-3 w-[563px] h-[735px] left-0 bottom-0 bg-[url('/images/fragment.png')]"></div>
                <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[12px] top-[328px] bg-[rgba(171,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>
                <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[1022px] top-[-1304px] bg-[rgba(113,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>
                <div className="absolute z-3 w-[332px] h-[41px] left-[calc(50%-350px/2-160px)] 2xl:left-[calc(50%-250px)] xl:left-[calc(50%-453px)] top-[80px] bg-[url('/images/Logo.png')]"></div>
                <div className="absolute z-4 bg-cover bg-center w-[387px] h-[387px] right-[163px] top-[27px] bg-[url('/images/Gold1.png')]"></div>
                <div className="absolute z-4 bg-cover bg-center w-[458px] h-[262px] right-[235px] bottom-0 bg-[url('/images/Gold2.png')]"></div>
            </>
        )}

        {/* Мобильная версия (375px) */}
        {device === 'mobile' && (
            <>
                <div className="absolute z-4 w-[369px] bg-cover bg-center h-[536px] left-[calc(50%-369px/2-16px)] bottom-[186px] bg-[url('/images/zeus.png')]"></div>
                <div className="absolute z-4 w-[270px] h-[265px] bg-cover left-0 top-[372.64px] bg-[url('/images/fragment.png')]"></div>
                <div className="absolute z-6 w-[235px] bg-cover h-[235px] right-[-110px] top-[400px] bg-[url('/images/Gold1.png')]"></div>
                <div className="absolute z-3 w-[1671px] h-[940px] left-[calc(50%-1671px/2)] top-[calc(50%-940px/2)] bg-[url('/images/main_bg.png')] bg-cover bg-center mix-blend-luminosity"></div>
                <div className="absolute z-3 w-[174.55px] bg-cover h-[21.43px] left-[calc(50%-174.55px/2+0.22px)] top-[35px] bg-[url('/images/Logo.png')]"></div>
            </>
        )}

        {/* Общий фон для всех разрешений */}
        <div className="absolute z-1 w-full h-full bg-[url('/images/main_bg.png')] bg-cover bg-center mix-blend-luminosity opacity-48"></div>
    </div>)
}