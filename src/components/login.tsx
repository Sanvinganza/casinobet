import { useMediaQuery } from "../hooks/useMediaQuery";
import Form from "./Form";

export const Login = () => {
    const device = useMediaQuery();

    const getLoginStyles = () => {
        switch(device) {
            case 'mobile':
                return 'w-full h-[426px] right-0 bottom-0 rounded-t-[24px] bg-[#0F0219]';
            case 'tablet':
                return 'h-[100vh] w-[350px] right-0 top-0 bg-[#000000B2] flex items-center justify-center';
            case 'desktop':
                return 'h-[100vh] w-[580px] my-auto flex items-center justify-center right-0 bg-[#000000B2]';
            default:
                return 'h-[100vh] w-[580px] my-auto flex items-center justify-center right-0 bg-[#000000B2]';
        }
    };

    return(
        <div className={`absolute z-5 ${getLoginStyles()} backdrop-blur-[7.9px]`}>
            <Form device={device} />
        </div>
    )
}