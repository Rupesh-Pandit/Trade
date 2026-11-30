import React from 'react'

function Hero() {
    return ( 
        <div className="container text-center mt-2 p-5">
            <div className="row p-5">

            
            <h3 className=' mb-4' >Zerodha Products</h3>
            <p className=' mb-4' style={{fontSize:"1.2rem"}}>Sleek, modern, and intuitive trading platforms</p>
            <p>Check out our <a href="#" style={{textDecoration:"none"}}>investment offerings <i className="fa-solid fa-arrow-right-long"/></a></p>
            </div>
            <hr style={{marginTop:"3rem"}}/>
        </div>
     );
}

export default Hero;