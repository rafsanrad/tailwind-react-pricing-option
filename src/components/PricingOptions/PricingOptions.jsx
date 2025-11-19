import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyPricingCard from '../DaisyPricing/DaisyPricingCard';

const PricingOptions = ({pricingPromise}) => {
    const pricingData=use(pricingPromise)
    // console.log(pricingData)
    return (
        <div>
            <h2 className='text-5xl'>Get Our Membership</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                {/* {
                    pricingData.map(pricing=><PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                } */}
                {
                    pricingData.map(pricing=><DaisyPricingCard key={pricing.id} pricing={pricing}></DaisyPricingCard>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;