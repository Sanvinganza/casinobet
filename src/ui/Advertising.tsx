export const Advertising = () => {
    return (
        <div className="absolute z-5 left-[calc(50%-412px)] top-[calc(50%-228px)]">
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

