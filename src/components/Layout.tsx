import type { ReactNode } from "react"
import { Advertising } from "../ui/Advertising"

type LayoutProps = {
    children?: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
    return (<div className="relative w-[100vw] h-[100vh] bg-[#52098B] overflow-hidden">
        {children}
        <div className="absolute z-4 w-[741px] bg-cover bg-center h-[1075px] left-[43px] bottom-0 bg-[url('/images/zeus.png')]"></div>

        <div className="absolute z-3 w-[563px] h-[735px] left-0 bottom-0 bg-[url('/images/fragment.png')]"></div>
        
        <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[12px] top-[328px] bg-[rgba(171,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>

        <div className="absolute z-2 w-[835.28px] h-[1668px] rounded-[50%] left-[1022px] top-[-1304px] bg-[rgba(113,74,255,0.78)] mix-blend-color-dodge blur-[50.6771px]"></div>
        
        <div className="absolute z-3 w-[332px] h-[41px] left-[calc(50%-166px)] top-[80px] bg-[url('/images/Logo.png')]"></div>

        <div className="absolute z-1 w-[1920px] h-[1080px] bg-[url('/images/main_bg.png')] bg-cover bg-center mix-blend-luminosity left-[calc(50%-1919px/2-0.5px)] top-[calc(50%-1080px/2)]" />

        <div className="absolute z-4 bg-cover bg-center w-[387px] h-[387px] right-[393px] top-[27px] bg-[url('/images/Gold1.png')]"></div>

        <div className="absolute z-4 bg-cover bg-center w-[458px] h-[262px] right-[565px] bottom-0 bg-[url('/images/Gold2.png')]"></div>
    </div>)
}
