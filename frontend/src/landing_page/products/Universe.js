import React from 'react'

function Universe() {
    return ( 
        <div className="container text-center p-5">
            <div className="row " >
                <div className="row mb-5">
                    <h4 className='mb-4'>The Zerodha Universe</h4>
                    <p >Extend your trading and investment experience even further with our partner platforms</p>
                </div>
                <div className="row mb-5" style={{fontSize:'0.8rem'}}>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>
                        <img src="media\images\zerodhafundhouse.png" alt="" style={{width:"50%" , marginBottom:"1rem"}}/>
                        <p className='px-5 text-muted' text-muted>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
                        </a>
                    </div>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>

                        <img src="media\images\sensibull-logo.svg" alt="" style={{width:"55%", marginBottom:"2rem"}}/>
                        <p className='px-5 text-muted'>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
                        </a>
                    </div>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>
                        <img src="media\images\tijori.svg" alt="" style={{width:"37%", marginBottom:"1rem"}}/>
                        <p className='px-5 text-muted'>Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>

                        </a>
                    </div>
                </div>

               <div className="row" style={{fontSize:'0.8rem'}}>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>
                        <img src="media\images\streak-logo.png" alt="" style={{width:"50%" , marginBottom:"1rem"}}/>
                        <p className='px-5 text-muted' text-muted>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                        </a>
                    </div>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>

                        <img src="media\images\smallcase-logo.png" alt="" style={{width:"55%", marginBottom:"2rem"}}/>
                        <p className='px-5 text-muted'>Thematic investing platform that helps you invest in diversified baskets of stocks or ETFs.</p>
                        </a>
                    </div>
                    <div className="col-4">
                        <a href="" style={{textDecoration:"none"}}>
                        <img src="media\images\ditto-logo.png" alt="" style={{width:"37%", marginBottom:"2rem"}}/>
                        <p className='px-5 text-muted'>Personalized advice on life and health insurance. No spam and no mis-selling.</p>

                        </a>
                    </div>
                </div>
                 <div className="container mt-5 btn-primary">
                <button type='button' className='btn btn-primary' style={{padding:"0.6rem 2rem", fontSize:"1.25rem"}}>SignUp for free</button>

                 </div>

            </div>
        </div>
     );
}

export default Universe;