import SingleFeature from "./SingleFeature";
import { Icon } from "@iconify/react";

type planstype = {
    type: string;
    price: number;
    text: string;
    benefits: string[]
}

interface SinglePlanProps {
    plan: planstype;
    onSelect: (plan: planstype) => void;
}

const SinglePlan = ({ plan, onSelect }: SinglePlanProps) => {
    const { type, price, text, benefits } = plan;
    return (
        <div className="xl:col-span-4 md:col-span-6 col-span-12" >
            <div className="shadow-card-shadow relative h-full sm:px-15 px-6 sm:pt-3.438 sm:pb-12 sm:py-0 py-9 before:content-[''] before:absolute before:w-full before:h-11.563 before:bg-contain before:bg-center before:bg-no-repeat before:bg-[url('/images/plan/price-overlay.svg')]'/images/plan/price-overlay-dark.svg')] before:top-20% before:right-0 bg-white z-1 flex flex-col justify-between lg:mb-0 mb-1.875">
                <div className="">
                    <p className="text-primary text-lg font-semibold">
                        {type}
                    </p>
                    <h3 className="relative mb-6">
                        <sub className="text-65 font-semibold text-black">
                            {price}
                        </sub>
                        <sup className="text-xl font-semibold text-black/50 absolute top-6">
                            $
                        </sup>
                    </h3>
                    <p className="text-black/50 text-lg mb-4 pb-4">
                        {text}
                    </p>
                    <ul className="pb-6">
                        {benefits.map((benefit: any, benefitIndex: any) => (
                            <SingleFeature key={benefitIndex} text={benefit} />
                        ))}
                    </ul>
                </div>
                <button
                    onClick={() => onSelect(plan)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm select-none transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-primary bg-primary text-white hover:bg-white hover:text-primary font-medium h-10 px-4 text-sm cursor-pointer"
                >
                    Get Started
                </button>
            </div>
        </div>
    )
}

export default SinglePlan;