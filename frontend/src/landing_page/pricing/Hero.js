import React from 'react'

function Hero() {
    return ( 
        <div className="container p-5 ">
            <div className="row text-center p-4">
                <h3>Changes</h3>
                <h5 className='text-muted'>List of all charges and taxes</h5>
                <div className="row" style={{marginTop:"5rem"}}>
                    <div className="col">
                        <img src="\media\images\pricing0.svg" alt="" style={{width:"72%",  marginBottom:"2rem"}}/>
                        <h1 className='fs-3 mb-4'>Free equity delivery</h1>
                        <p className='px-3'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                    </div>
                    <div className="col">
                        <img src="\media\images\other-20.svg" alt="" style={{width:"72%", marginBottom:"2rem"}}/>
                        <h1 className='fs-3 mb-4'>Intraday and F&O trades</h1>
                        <p className='p-2'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                    </div>
                    <div className="col">
                        <img src="\media\images\pricingMF.svg" alt="" style={{width:"72%", marginBottom:"2rem"}}/>
                        <h1 className='fs-3 mb-4 '>Free direct MF</h1>
                        <p className='p-2'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Hero;