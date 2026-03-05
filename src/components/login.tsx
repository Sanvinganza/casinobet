import { useMediaQuery } from "../hooks/useMediaQuery";
import Form from "./Form";

export const Login = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');

    return(
        <div className={`
            absolute z-5 
            ${isMobile 
                ? 'w-full h-[426px] right-0 bottom-0 rounded-t-[24px] bg-[#0F0219]' 
                : 'h-[100vh] w-[580px] my-auto flex items-center justify-center right-0 bg-[#000000B2]'
            } 
            backdrop-blur-[7.9px]
        `}>
            <Form isMobile={isMobile} />
        </div>
    )
}