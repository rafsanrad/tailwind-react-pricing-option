import React from 'react';
import PricingFeatures from './PricingFeatures';

const PricingCard = ({pricing}) => {
    // destructuring
    const {name,price,description,features}=pricing;
    // console.log(pricing)
    return (
        <div className='border bg-amber-600 rounded-2xl p-4 flex flex-col'>
            {/* card header */}
            <div>
                <h1 className='text-5xl'>{name}</h1>
                <h4 className='text-3xl'>{price}</h4>
            </div>
            {/* card body */}
            <div className='bg-amber-400 p-4 rounded-2xl mt-10 flex-1'>
                <p>{description}</p>
                {
                    features.map((feature,index)=><PricingFeatures key={index} feature={feature}></PricingFeatures>)
                }
            </div>
            <button className="btn mt-4 w-full">Subscribe</button>
        </div>
    );
};

export default PricingCard;