import React from 'react'

function RightSection({title, content, learnMore, imageLink}) {
    return ( 
        <div className="container p-5">
            <div className="row align-items-center">
                <div className="col-5 align-items-center p-5">
                    <h4>{title}</h4>
                    <p className='lh-lg'>{content}</p>
                    <a href="" style={{textDecoration:"none"}}>Learn more <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-1"></div>
                <div className="col-6">
                    
                    <img style={{width:"103%"}}src={imageLink} alt="" />
                </div>
            </div>
        </div>
     );
}

export default RightSection;