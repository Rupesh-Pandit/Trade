import React from 'react'
import TopBar from './TopBar';
import "./NotfoundPage.css";
import { Link } from 'react-router-dom';

const NotfoundPage =()=>{
    return (
        <div className='notfoundContainer'>
 
       
    <div className="not-found">
      <h1>404...</h1>
      <h2>Sorry, Page Not Found</h2>
      <p>We couldn’t find the page you were looking for. Visit Zerodha’s <Link to="/">home page</Link> </p>
    </div>
     </div>
  );
}

export default NotfoundPage;