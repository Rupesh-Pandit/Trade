import React from 'react'
import { Link } from 'react-router-dom';


function NotFound() {
    return ( 
        <div className="container mt-5 p-5 text-center">
            <div className="row">
                <div className="col">
            <h2>404</h2>
            <h3>Sorry, Page Not Found</h3>
            <p className='fs-5'>We couldn’t find the page you were looking for. Visit Zerodha’s <Link to="/">home page</Link> </p>
                </div>
            </div>

        </div>
     );
}

export default NotFound;