import { useMediaQuery } from '../hooks/useMediaQuery';

export const Advertising = () => {
    const device = useMediaQuery();

    if (device === 'mobile') {
        return (
            <div className="absolute z-5 left-[calc(50%-416px/2+0.5px)] top-[calc(50%-233.04px/2-290.48px)]">
                <div className="relative w-[416px] h-[233.04px]">
                    <div className="absolute w-[416px] h-[233.04px] bg-center bg-cover bg-[url('/images/ads_bg.gif')] mix-blend-screen scale-x-[-1]"></div>
                    <div className="absolute w-[416px] h-[233.04px] bg-center bg-cover bg-[url('/images/ads_bg.gif')] mix-blend-screen"></div>
                    <div className="absolute z-2 w-[279px] h-[102px] left-[calc((100%-279px)/2)] top-[36px] bg-[url('/images/200.png')] bg-center bg-contain bg-no-repeat animate-scale-pulse" />
                    <div className="absolute z-2 w-[270px] h-[29px] bg-center bg-cover left-[calc(50%-270px/2)] top-[159.13px] bg-[url('/images/freespin.png')]"></div>
                    <div className="absolute w-[239px] h-[21px] bg-center bg-cover left-[calc(50%-239px/2)] top-[204.31px] bg-[url('/images/registration.png')]"></div>
                    <div className="absolute w-[329.63px] h-[112.94px] left-[calc(50%-329.63px/2-1.79px)] top-[42.93px] bg-gradient-to-b from-[#00FFD5] to-[#00BAFE] border-4 border-black shadow-[0_34.7518px_0_#000] rounded-[16.3538px]"></div>
                </div>
            </div>
        );
    }

    if (device === 'tablet') {
        return (
            <div className="absolute z-5 left-[calc(50%-350px/2-290px)] top-[calc(50%-326.26px/2)]">
                <div className="relative w-[582.4px] h-[326.26px]">
                    <div className="absolute w-[582.4px] h-[326.26px] bg-center bg-cover bg-[url('/images/ads_bg.gif')] mix-blend-screen scale-x-[-1]"></div>
                    <div className="absolute w-[582.4px] h-[326.26px] bg-center bg-cover bg-[url('/images/ads_bg.gif')] mix-blend-screen"></div>
                    <div className="absolute z-2 w-[390.6px] h-[142.8px] left-[calc((100%-390.6px)/2)] top-[50.4px] bg-[url('/images/200.png')] bg-center bg-contain bg-no-repeat animate-scale-pulse" />
                    <div className="absolute z-2 w-[378px] h-[40px] bg-center bg-cover left-[calc(50%-378px/2)] top-[222.78px] bg-[url('/images/freespin.png')]"></div>
                    <div className="absolute w-[334.6px] h-[29.4px] bg-center bg-cover left-[calc(50%-334.6px/2)] top-[286.03px] bg-[url('/images/registration.png')]"></div>
                    <div className="absolute w-[461.48px] h-[158.12px] left-[calc(50%-461.48px/2-2.51px)] top-[60.1px] bg-gradient-to-b from-[#00FFD5] to-[#00BAFE] border-4 border-black shadow-[0_48.65px_0_#000] rounded-[22.9px]"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="absolute z-5 left-[calc(50%-412px)] top-[calc(50%-228px)] 2xl:left-[calc(50%-612px)] xl:left-[calc(50%-712px)]">
            <div className="relative w-[814px] h-[456px]">
                <div className="absolute z-2 w-[814px] h-[456px] top-[-16px] left-[11px] bg-center bg-cover bg-[url('/images/ads_bg.gif')]"></div>
                <div className="absolute z-2 w-[814px] h-[456px] top-[-16px] left-[11px] scale-x-[-1] bg-center bg-cover bg-[url('/images/ads_bg.gif')]"></div>
                <div className="absolute z-2 w-[538px] h-[231px] left-[150px] top-[36px] bg-[url('/images/200.png')] bg-contain bg-no-repeat animate-scale-pulse" />
                <div className="absolute z-2 w-[523px] h-[56px] left-[calc(50%-545px/2+14px)] top-[301px] bg-[url('/images/freespin.png')]"></div>
                <div className="absolute z-2 w-[466px] h-[48px] left-[calc(50%-466px/2+2.5px)] top-[389px] bg-[url('/images/registration.png')]"></div>
                <div className="absolute w-[662px] h-[300px] left-[calc(50%-645px/2-3.5px)] top-[69px] bg-[url('/images/rectangle.png')]" />
            </div>
        </div>
    )
}